import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { siteConfig } from '@/lib/siteConfig';
import { leadEmail, parisNow, type Lead } from '@/lib/lead-email';

// nodemailer needs Node.js (not the Edge runtime).
export const runtime = 'nodejs';

type AppointmentData = {
  /** "appointment" (default, booking form) or "callback" (hero callback card). */
  type?: 'appointment' | 'callback';
  service?: string;
  date?: string;
  time?: string;
  location?: string;
  /** Callback card answer to "Assuré ?": "Oui", "Non" or "Je ne sais pas". */
  insurance?: string;
  customerName?: string;
  customerPhone?: string;
  notes?: string;
  /**
   * Honeypot field — must stay empty. Bots fill it in. (It used to be "company", which
   * Chrome's autofill filled for real visitors; that old field is now ignored.)
   */
  hp_check?: string;
};

/** Single-line text: no line breaks (they would end up in the email subject), trimmed and capped. */
function line(value: unknown, max: number): string {
  return typeof value === 'string' ? value.replace(/[\r\n]+/g, ' ').trim().slice(0, max) : '';
}

/**
 * SMTP settings come from environment variables (Netlify → Site configuration →
 * Environment variables, and .env.local for `npm run dev`):
 * SMTP_HOST, SMTP_PORT (465 by default), SMTP_SECURE (defaults to true on port 465),
 * SMTP_USER, SMTP_PASS, MAIL_FROM (defaults to SMTP_USER), MAIL_TO (defaults to the
 * site's contact address). See .env.example.
 */
function smtpTransport() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465;
  // On 587 the connection starts plain and switches to TLS (STARTTLS): require it,
  // so the password is never sent unencrypted.
  return nodemailer.createTransport({ host, port, secure, requireTLS: !secure, auth: { user, pass } });
}

export async function POST(request: NextRequest) {
  let data: AppointmentData;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Honeypot: if the hidden field is filled, it's a bot. Pretend success and drop it,
  // but log it so a dropped request shows up in the Netlify function logs.
  if (typeof data.hp_check === 'string' && data.hp_check.trim() !== '') {
    console.warn('Request dropped: honeypot field filled (treated as spam).');
    return NextResponse.json({ success: true });
  }

  // A phone number is always needed (we confirm by phone). A callback request only
  // needs name + phone; without a service it is filed as "À préciser".
  const isCallback = data.type === 'callback';
  const name = line(data.customerName, 100);
  const phone = line(data.customerPhone, 30);
  const service = line(data.service, 80) || (isCallback ? 'À préciser' : '');
  const date = line(data.date, 10);
  const time = line(data.time, 5);
  const phoneDigits = phone.replace(/\D/g, '');
  const validSlot = /^\d{4}-\d{2}-\d{2}$/.test(date) && /^\d{2}:\d{2}$/.test(time);

  if (!service || phoneDigits.length < 9 || (!isCallback && !validSlot)) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const location =
    data.location === 'atelier'
      ? 'Atelier'
      : data.location === 'domicile'
        ? 'À domicile'
        : 'À définir';

  const lead: Lead = {
    kind: isCallback ? 'callback' : 'appointment',
    name: name || 'Non renseigné',
    phone,
    service,
    date: isCallback ? undefined : date,
    time: isCallback ? undefined : time,
    location,
    insurance: line(data.insurance, 40) || undefined,
    notes: typeof data.notes === 'string' ? data.notes.trim().slice(0, 2000) || undefined : undefined,
    receivedAt: parisNow(),
  };

  const transport = smtpTransport();
  if (!transport) {
    console.error('Email not configured: set SMTP_HOST, SMTP_USER and SMTP_PASS.');
    return NextResponse.json({ error: 'Email not configured' }, { status: 500 });
  }

  const sender = process.env.MAIL_FROM || process.env.SMTP_USER!;
  const from = sender.includes('<') ? sender : `"Site ${siteConfig.name}" <${sender}>`;
  const to = process.env.MAIL_TO || siteConfig.email;
  const { subject, text, html } = leadEmail(lead);

  try {
    await transport.sendMail({ from, to, subject, text, html });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error sending the request email:', error);
    return NextResponse.json({ error: 'Email could not be sent' }, { status: 502 });
  }
}
