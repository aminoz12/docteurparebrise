import { NextRequest, NextResponse } from 'next/server';
import { google } from 'googleapis';

type AppointmentData = {
  /** "appointment" (default, booking form) or "callback" (home-page lead card). */
  type?: 'appointment' | 'callback';
  service: string;
  date?: string;
  time?: string;
  location?: string;
  /** Callback card answer to "Assuré ?": "Oui", "Non" or "Je ne sais pas". */
  insurance?: string;
  customerName?: string;
  customerPhone?: string;
  notes?: string;
  /** Honeypot field — must stay empty. Bots fill it in. */
  company?: string;
};

/** Current date/time in Paris as "YYYY-MM-DD HH:MM" (server may run in UTC). */
function parisNow(): string {
  const parts = new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')} ${get('hour')}:${get('minute')}`;
}

// Initialize Google Sheets API
async function getSheetsClient() {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  const sheets = google.sheets({ version: 'v4', auth });
  return sheets;
}

// Get or create the sheet tab name and return both name and sheetId
async function getSheetInfo(sheets: any, spreadsheetId: string): Promise<{ name: string; sheetId: number | undefined }> {
  const preferredSheetName = process.env.GOOGLE_SHEET_NAME || 'Rendez-vous';
  
  try {
    // Get spreadsheet metadata to list all sheets
    const spreadsheet = await sheets.spreadsheets.get({
      spreadsheetId,
    });

    const sheetTabs = spreadsheet.data.sheets || [];
    
    // Check if preferred sheet name exists
    const existingSheet = sheetTabs.find((sheet: any) => 
      sheet.properties.title === preferredSheetName
    );
    
    if (existingSheet) {
      return {
        name: preferredSheetName,
        sheetId: existingSheet.properties.sheetId,
      };
    }
    
    // If not found, use the first sheet
    if (sheetTabs.length > 0) {
      const firstSheet = sheetTabs[0];
      const firstSheetName = firstSheet.properties.title;
      console.log(`Sheet "${preferredSheetName}" not found. Using "${firstSheetName}" instead.`);
      return {
        name: firstSheetName,
        sheetId: firstSheet.properties.sheetId,
      };
    }
    
    // If no sheets exist, create one
    const createResponse = await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [{
          addSheet: {
            properties: {
              title: preferredSheetName,
            },
          },
        }],
      },
    });
    
    const newSheetId = createResponse.data.replies?.[0]?.addSheet?.properties?.sheetId;
    
    return {
      name: preferredSheetName,
      sheetId: newSheetId,
    };
  } catch (error: any) {
    console.error('Error getting sheet name:', error);
    // Fallback to preferred name
    return {
      name: preferredSheetName,
      sheetId: undefined,
    };
  }
}

// Ensure headers exist in the sheet
async function ensureHeaders(sheets: any, spreadsheetId: string, sheetName: string) {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${sheetName}!A1:F1`,
    });

    // If no headers exist, create them
    if (!response.data.values || response.data.values.length === 0) {
      const headers = [
        [
          'Nom du client',
          'Numero du Telephone',
          'Service',
          'Date',
          'Lieu',
          'Notes',
        ],
      ];

      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${sheetName}!A1:F1`,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: headers,
        },
      });
    }
  } catch (error) {
    // If headers don't exist, try to create them
    try {
      const headers = [
        [
          'Nom du client',
          'Numero du Telephone',
          'Service',
          'Date',
          'Lieu',
          'Notes',
        ],
      ];

      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${sheetName}!A1:F1`,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: headers,
        },
      });
    } catch (createError) {
      console.error('Error creating headers:', createError);
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const data: AppointmentData = await request.json();

    // Honeypot: if the hidden field is filled, it's a bot. Pretend success and drop it.
    if (data.company && data.company.trim() !== '') {
      return NextResponse.json({ success: true });
    }

    // Validate required fields (a phone number is needed to confirm by call).
    // A callback request (home-page card) only needs a phone number: the
    // service is asked on the phone, so it defaults to "À préciser".
    const isCallback = data.type === 'callback';
    const service = data.service?.trim() || (isCallback ? 'À préciser' : '');
    const phoneDigits = (data.customerPhone ?? '').replace(/\D/g, '');
    if (!service || phoneDigits.length < 9 || (!isCallback && (!data.date || !data.time))) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check environment variables
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;
    const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY;

    if (!spreadsheetId) {
      console.error('Missing GOOGLE_SHEET_ID environment variable');
      return NextResponse.json(
        { error: 'Google Sheet ID not configured. Please set GOOGLE_SHEET_ID in environment variables.' },
        { status: 500 }
      );
    }

    if (!serviceAccountEmail || !privateKey) {
      console.error('Missing Google Service Account credentials');
      return NextResponse.json(
        { error: 'Google Service Account not configured. Please set GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_PRIVATE_KEY in environment variables.' },
        { status: 500 }
      );
    }

    const sheets = await getSheetsClient();

    // Get or create the sheet name and sheetId (saves one API call)
    const { name: sheetName, sheetId } = await getSheetInfo(sheets, spreadsheetId);

    // Ensure headers exist
    await ensureHeaders(sheets, spreadsheetId, sheetName);

    // Format date with time: "YYYY-MM-DD HH:MM". A callback has no slot, so we
    // log when the request came in and flag it in the notes.
    const dateTime = isCallback ? parisNow() : `${data.date} ${data.time}`;
    // A callback may say where the work should happen; otherwise it is decided on the phone.
    const lieu =
      data.location === 'atelier'
        ? 'Atelier'
        : data.location === 'domicile'
          ? 'À domicile'
          : isCallback
            ? 'À définir'
            : 'À domicile';
    const notes = isCallback
      ? [
          'DEMANDE DE RAPPEL (site)',
          data.insurance ? `Assuré : ${data.insurance}` : null,
          data.notes,
        ]
          .filter(Boolean)
          .join(' – ')
      : data.notes || '';

    // Prepare row data in the correct order: Nom du client, Numero du Telephone, Service, Date, Lieu, Notes
    const row = [
      data.customerName || '',
      data.customerPhone || '',
      service,
      dateTime,
      lieu,
      notes,
    ];

    // Find the next empty row by checking ONLY column A
    let nextRow = 2; // Start after header row (row 1)
    try {
      const existingData = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: `${sheetName}!A:A`, // Check ONLY column A to find last row
      });
      
      if (existingData.data.values && existingData.data.values.length > 0) {
        // Find the last row with data in column A
        // Start from the end and work backwards
        for (let i = existingData.data.values.length - 1; i >= 0; i--) {
          const cellValue = existingData.data.values[i]?.[0];
          if (cellValue !== undefined && cellValue !== null && String(cellValue).trim() !== '') {
            nextRow = i + 2; // +2 because array is 0-indexed and we need next row after last data row
            break;
          }
        }
      }
    } catch (error) {
      console.log('Could not determine next row, using row 2');
    }

    // Expand the sheet if needed to accommodate the new row
    if (sheetId !== undefined) {
      try {
        // Get sheet properties to check current row count
        const sheetProps = await sheets.spreadsheets.get({
          spreadsheetId,
          ranges: [`${sheetName}!A1`],
          fields: 'sheets.properties.gridProperties',
        });
        
        const currentRowCount = sheetProps.data.sheets?.[0]?.properties?.gridProperties?.rowCount || 1000;
        
        // If we need more rows, expand the sheet
        if (nextRow > currentRowCount) {
          await sheets.spreadsheets.batchUpdate({
            spreadsheetId,
            requestBody: {
              requests: [{
                appendDimension: {
                  sheetId: sheetId,
                  dimension: 'ROWS',
                  length: nextRow - currentRowCount + 10, // Add extra rows for future use
                },
              }],
            },
          });
        }
      } catch (expandError) {
        console.log('Could not expand sheet, will try to write anyway');
      }
    }

    // Use update to write directly to the row starting from column A
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${sheetName}!A${nextRow}`, // Start from column A only
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [row], // This will fill columns A, B, C, D, E, F starting from A
      },
    });

    // Format the inserted row with 14px font size and bold
    if (sheetId !== undefined) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: {
          requests: [{
            repeatCell: {
              range: {
                sheetId: sheetId,
                startRowIndex: nextRow - 1, // 0-indexed
                endRowIndex: nextRow,
                startColumnIndex: 0, // Column A
                endColumnIndex: 6, // Column F (exclusive)
              },
              cell: {
                userEnteredFormat: {
                  textFormat: {
                    fontSize: 14,
                    bold: true,
                  },
                },
              },
              fields: 'userEnteredFormat.textFormat.fontSize,userEnteredFormat.textFormat.bold',
            },
          }],
        },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error saving appointment:', error);
    const errorMessage = error?.message || 'Failed to save appointment';
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

