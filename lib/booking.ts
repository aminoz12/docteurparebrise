import { siteConfig } from "./siteConfig";

export const bookingServices = [
  "Remplacement de pare-brise",
  "Réparation d'impact",
  "Vitres teintées",
  "Rénovation de phares",
  "Reproduction de clés",
] as const;

export const SLOT_MINUTES = 30;
/** Minimum notice for a same-day booking, in minutes. */
export const SAME_DAY_NOTICE_MINUTES = 60;

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

const toHHMM = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

/** Parses "yyyy-mm-dd" as a local date (avoids the UTC shift of new Date(string)). */
export function parseLocalDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? null : date;
}

export function todayISO(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function scheduleFor(value: string) {
  const date = parseLocalDate(value);
  if (!date) return null;
  return siteConfig.openingHours.find((entry) => entry.dow === date.getDay()) ?? null;
}

export function isOpenOn(value: string): boolean {
  const schedule = scheduleFor(value);
  return Boolean(schedule && schedule.open && schedule.close);
}

/** Bookable time slots for a given date, derived from the opening hours. */
export function slotsFor(value: string, now = new Date()): string[] {
  const schedule = scheduleFor(value);
  if (!schedule || !schedule.open || !schedule.close) return [];

  const date = parseLocalDate(value)!;
  const isToday = date.toDateString() === now.toDateString();
  const earliest = isToday
    ? now.getHours() * 60 + now.getMinutes() + SAME_DAY_NOTICE_MINUTES
    : 0;

  const slots: string[] = [];
  const open = toMinutes(schedule.open);
  const close = toMinutes(schedule.close);
  for (let t = open; t + SLOT_MINUTES <= close; t += SLOT_MINUTES) {
    if (t >= earliest) slots.push(toHHMM(t));
  }
  return slots;
}
