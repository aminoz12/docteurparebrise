import { siteConfig } from '@/lib/siteConfig';

/** A request from the site, already validated by the API route. */
export type Lead = {
  /** "callback" = hero card "Être rappelé", "appointment" = /rendez-vous booking form. */
  kind: 'callback' | 'appointment';
  name: string;
  phone: string;
  service: string;
  /** Appointment only: "YYYY-MM-DD". */
  date?: string;
  /** Appointment only: "HH:MM". */
  time?: string;
  /** "Atelier", "À domicile" or "À définir". */
  location: string;
  insurance?: string;
  notes?: string;
  /** When the request came in, Paris time, e.g. "15/12/2026 à 14:05". */
  receivedAt: string;
};

/** Current date and time in Paris, "15/12/2026 à 14:05" (the server may run in UTC). */
export function parisNow(): string {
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
  return `${get('day')}/${get('month')}/${get('year')} à ${get('hour')}:${get('minute')}`;
}

/** "2026-12-15" → "mardi 15 décembre 2026". */
export function frenchDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** The email the workshop receives for each request: subject, plain text and HTML. */
export function leadEmail(lead: Lead): { subject: string; text: string; html: string } {
  const isCallback = lead.kind === 'callback';
  const serviceKnown = lead.service !== 'À préciser';
  const when = lead.date && lead.time ? `${frenchDate(lead.date)} à ${lead.time.replace(':', 'h')}` : '';

  const subject = isCallback
    ? `📞 Rappel demandé : ${lead.name}${serviceKnown ? ` – ${lead.service}` : ''}`
    : `📅 Nouveau RDV : ${when} – ${lead.service}`;

  const title = isCallback ? 'Demande de rappel' : 'Demande de rendez-vous';
  const intro = isCallback
    ? 'Un client demande à être rappelé.'
    : 'Un client a choisi un créneau en ligne. Appelez-le pour confirmer.';

  const rows: [string, string][] = [
    ['Nom', lead.name],
    ['Téléphone', lead.phone],
    ['Service', lead.service],
    ...(when ? ([['Créneau', when]] as [string, string][]) : []),
    ['Lieu', lead.location],
    ...(lead.insurance ? ([['Assuré', lead.insurance]] as [string, string][]) : []),
    ...(lead.notes ? ([['Message', lead.notes]] as [string, string][]) : []),
    ['Reçu le', lead.receivedAt],
  ];

  const text = [
    `${title} – site ${siteConfig.name}`,
    '',
    intro,
    '',
    ...rows.map(([label, value]) => `${label} : ${value}`),
  ].join('\n');

  const telHref = `tel:${lead.phone.replace(/[^\d+]/g, '')}`;
  const htmlRows = rows
    .map(([label, value]) => {
      const cell =
        label === 'Téléphone'
          ? `<a href="${escapeHtml(telHref)}" style="color:#e10600;font-weight:700;text-decoration:none">${escapeHtml(value)}</a>`
          : escapeHtml(value).replace(/\n/g, '<br>');
      return `<tr>
        <td style="padding:10px 12px;border-bottom:1px solid #eeeeee;color:#666666;font-size:14px;white-space:nowrap;vertical-align:top">${label}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #eeeeee;color:#111111;font-size:15px;font-weight:600">${cell}</td>
      </tr>`;
    })
    .join('');

  const html = `<!doctype html>
<html lang="fr">
<body style="margin:0;padding:24px;background:#f5f5f5;font-family:Arial,Helvetica,sans-serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden">
    <tr>
      <td style="background:#0a0a0a;padding:20px 24px;border-bottom:4px solid #ffc400">
        <div style="color:#ffc400;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase">${escapeHtml(siteConfig.name)}</div>
        <div style="color:#ffffff;font-size:22px;font-weight:800;margin-top:4px">${title}</div>
      </td>
    </tr>
    <tr>
      <td style="padding:20px 24px 8px;color:#333333;font-size:15px">${intro}</td>
    </tr>
    <tr>
      <td style="padding:0 12px 8px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${htmlRows}</table>
      </td>
    </tr>
    <tr>
      <td style="padding:16px 24px 28px">
        <a href="${escapeHtml(telHref)}" style="display:inline-block;background:#e10600;color:#ffffff;font-weight:700;font-size:15px;text-decoration:none;padding:12px 22px;border-radius:999px">Appeler ${escapeHtml(lead.name)}</a>
      </td>
    </tr>
  </table>
  <p style="max-width:560px;margin:12px auto 0;color:#999999;font-size:12px;text-align:center">Envoyé automatiquement par le formulaire du site.</p>
</body>
</html>`;

  return { subject, text, html };
}
