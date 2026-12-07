export type OpeningDay = {
  day: string;
  /** JavaScript weekday index: 0 = Sunday … 6 = Saturday */
  dow: number;
  open: string | null;
  close: string | null;
};

export type SocialLink = {
  name: "Instagram" | "Facebook" | "TikTok" | "LinkedIn";
  href: string;
};

export type ServiceArea = {
  city: string;
  postalCode: string;
  /** Département number, e.g. "95" */
  department: string;
};

export const siteConfig = {
  name: "Docteur Pare-Brise",
  shortName: "Pare-Brise",
  /** Spellings people (and AI engines) use when searching for us. */
  alternateNames: ["Docteur Pare Brise", "Dr Pare-Brise", "Docteur Parebrise"],
  legalName: "Docteur Pare-Brise",
  siren: "940 492 770",
  siret: "940 492 770 00018",
  city: "Argenteuil",
  postalCode: "95100",
  department: "Val-d'Oise",
  departmentCode: "95",
  region: "Île-de-France",
  tagline: "Remplacement de pare-brise à Argenteuil",
  /** Meta description: keep under ~160 characters. */
  description:
    "Remplacement et réparation de pare-brise à Argenteuil, en atelier ou à domicile. Prise en charge assurance, franchise offerte, calibrage ADAS et garantie 2 ans.",
  // TODO: replace with the real custom domain once it's live (e.g. https://www.docteurparebrise.fr)
  url: "https://docteurparebrise.netlify.app",
  locale: "fr-FR",
  keywords: [
    "pare-brise",
    "remplacement pare-brise",
    "réparation impact pare-brise",
    "vitres teintées",
    "rénovation de phares",
    "vitrage auto",
    "Argenteuil",
  ],
  phone: "+33 9 61 11 30 16",
  whatsapp: "+33 6 61 69 23 60",
  email: "parebrisedocteur@gmail.com",
  addressLine1: "47 Rue du Gibet",
  addressLine2: "95100 Argenteuil, France",
  geo: { latitude: 48.9377154, longitude: 2.2191504 },
  /** Mobile-service radius around the workshop, in metres (used in JSON-LD). */
  serviceRadiusMeters: 50000,
  /**
   * Towns we regularly serve at home / at work (mobile service). Used for the
   * "Zones d'intervention" block, JSON-LD areaServed and llms.txt. The workshop
   * town comes first.
   */
  serviceAreas: [
    { city: "Argenteuil", postalCode: "95100", department: "95" },
    { city: "Bezons", postalCode: "95870", department: "95" },
    { city: "Sannois", postalCode: "95110", department: "95" },
    { city: "Cormeilles-en-Parisis", postalCode: "95240", department: "95" },
    { city: "Saint-Gratien", postalCode: "95210", department: "95" },
    { city: "Enghien-les-Bains", postalCode: "95880", department: "95" },
    { city: "Franconville", postalCode: "95130", department: "95" },
    { city: "Ermont", postalCode: "95120", department: "95" },
    { city: "Eaubonne", postalCode: "95600", department: "95" },
    { city: "Herblay-sur-Seine", postalCode: "95220", department: "95" },
    { city: "Montigny-lès-Cormeilles", postalCode: "95370", department: "95" },
    { city: "Taverny", postalCode: "95150", department: "95" },
    { city: "Colombes", postalCode: "92700", department: "92" },
    { city: "Gennevilliers", postalCode: "92230", department: "92" },
    { city: "Asnières-sur-Seine", postalCode: "92600", department: "92" },
    { city: "Bois-Colombes", postalCode: "92270", department: "92" },
    { city: "La Garenne-Colombes", postalCode: "92250", department: "92" },
    { city: "Courbevoie", postalCode: "92400", department: "92" },
    { city: "Nanterre", postalCode: "92000", department: "92" },
    { city: "Rueil-Malmaison", postalCode: "92500", department: "92" },
    { city: "Sartrouville", postalCode: "78500", department: "78" },
    { city: "Houilles", postalCode: "78800", department: "78" },
    { city: "Maisons-Laffitte", postalCode: "78600", department: "78" },
    { city: "Épinay-sur-Seine", postalCode: "93800", department: "93" },
    { city: "Saint-Denis", postalCode: "93200", department: "93" },
    { city: "Paris", postalCode: "75000", department: "75" },
  ] as ServiceArea[],
  /** Départements covered by the mobile service. */
  serviceDepartments: [
    { code: "95", name: "Val-d'Oise" },
    { code: "92", name: "Hauts-de-Seine" },
    { code: "78", name: "Yvelines" },
    { code: "93", name: "Seine-Saint-Denis" },
    { code: "75", name: "Paris" },
  ],
  /** Google rating shown on the site (kept in one place so it never drifts). */
  rating: { value: "4,9", count: 250 },
  paymentMethods: ["Carte bancaire", "Virement", "Espèces"],
  /** Opening hours — single source of truth for footer, contact page, booking slots & JSON-LD */
  openingHours: [
    { day: "Lundi", dow: 1, open: "09:30", close: "18:30" },
    { day: "Mardi", dow: 2, open: "09:30", close: "18:30" },
    { day: "Mercredi", dow: 3, open: "09:30", close: "18:30" },
    { day: "Jeudi", dow: 4, open: "09:30", close: "18:30" },
    { day: "Vendredi", dow: 5, open: "09:30", close: "18:30" },
    { day: "Samedi", dow: 6, open: "09:30", close: "12:30" },
    { day: "Dimanche", dow: 0, open: null, close: null },
  ] as OpeningDay[],
  /** Social profiles. Remove an entry to hide its icon everywhere. */
  social: [
    { name: "Instagram", href: "https://www.instagram.com/docteurparebrise" },
    { name: "Facebook", href: "https://www.facebook.com/docteurparebrise" },
    { name: "TikTok", href: "https://www.tiktok.com/@docteurparebrise" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/docteurparebrise" },
  ] as SocialLink[],
  /** Google Maps listing — used for directions and as the "reviews" link */
  mapsUrl:
    "https://www.google.com/maps/place/Docteur+pare+Brise/@48.9377154,2.2165755,17z/data=!3m2!4b1!5s0x47e66420f6833117:0x881c0ce66699e39c!4m6!3m5!1s0x47e665b0ec9534a7:0x2d39a6123d024a02!8m2!3d48.9377154!4d2.2191504!16s%2Fg%2F11x8xhl0bb?hl=fr",
};

export type SiteConfig = typeof siteConfig;

export function formatOpening(entry: OpeningDay): string {
  return entry.open && entry.close ? `${entry.open} – ${entry.close}` : "Fermé";
}

/** "9h30" style used in running text. */
const toFrenchTime = (hhmm: string) => hhmm.replace(/^0/, "").replace(":", "h");

/**
 * Prose summary of the opening hours, e.g.
 * "du lundi au vendredi de 9h30 à 18h30 et le samedi de 9h30 à 12h30".
 * Consecutive days with identical hours are merged.
 */
export function openingHoursSummary(): string {
  const open = siteConfig.openingHours.filter((entry) => entry.open && entry.close);
  const groups: { from: OpeningDay; to: OpeningDay }[] = [];
  for (const entry of open) {
    const last = groups[groups.length - 1];
    if (last && last.to.open === entry.open && last.to.close === entry.close) {
      last.to = entry;
    } else {
      groups.push({ from: entry, to: entry });
    }
  }
  const parts = groups.map(({ from, to }) => {
    const days =
      from === to
        ? `le ${from.day.toLowerCase()}`
        : `du ${from.day.toLowerCase()} au ${to.day.toLowerCase()}`;
    return `${days} de ${toFrenchTime(from.open!)} à ${toFrenchTime(from.close!)}`;
  });
  return parts.length > 1
    ? `${parts.slice(0, -1).join(", ")} et ${parts[parts.length - 1]}`
    : parts[0] ?? "";
}

export const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`;
