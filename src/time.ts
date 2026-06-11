// Schedule resolution + time formatting for the SeaBus tracker.
//
// The GTFS feed expresses each day's service as a set of "service_ids". The
// schedule for a given calendar date is the union of every service active that
// date. We resolve that here so holidays (Sunday service) and the FIFA World
// Cup 2026 / summer supplements are applied automatically — no special cases.

import {
  CALENDAR,
  CALENDAR_DATES,
  SERVICES,
  SERVICE_PERIOD,
  type Direction,
} from "./schedule";

const MS_PER_MIN = 60_000;

/** YYYYMMDD in local time, matching the GTFS date format. */
function ymd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}${m}${day}`;
}

/**
 * A short human label for the kind of service running today, including whether
 * the FIFA World Cup 2026 / summer supplements are in effect. Drives the status
 * chip in the header.
 */
export function serviceLabel(date: Date): string {
  const ids = activeServices(date);
  const dow = date.getDay();
  const hasWeekday = ids.has("1_merged_15529700");
  const hasSaturday = ids.has("2_merged_15529702");
  const hasSunday = ids.has("3_merged_15529701");
  // A 292xxx supplement means special event service is layered on top.
  const hasSupplement = [...ids].some((id) => id.startsWith("292"));

  let base: string;
  if (hasWeekday) base = "Weekday service";
  else if (hasSaturday) base = "Saturday service";
  else if (hasSunday)
    // Sunday service on a non-Sunday means a statutory holiday.
    base = dow === 0 ? "Sunday service" : "Holiday service";
  else base = "Limited service";

  return hasSupplement ? `${base} · FIFA 2026` : base;
}

/** The set of service_ids running on the given calendar date. */
function activeServices(date: Date): Set<string> {
  const key = ymd(date);
  const dow = date.getDay(); // 0 = Sunday .. 6 = Saturday
  const active = new Set<string>();

  for (const cal of CALENDAR) {
    if (key >= cal.start && key <= cal.end && cal.days[dow] === 1) {
      active.add(cal.serviceId);
    }
  }
  for (const ex of CALENDAR_DATES) {
    if (ex.date !== key) continue;
    if (ex.type === 1) active.add(ex.serviceId);
    else if (ex.type === 2) active.delete(ex.serviceId);
  }
  return active;
}

/**
 * Departure times (minutes since service-day midnight, sorted & de-duped) for a
 * single calendar date's service. Values >= 1440 are after-midnight sailings.
 */
export function departuresForDate(direction: Direction, date: Date): number[] {
  const seen = new Set<number>();
  for (const id of activeServices(date)) {
    const svc = SERVICES[id];
    if (!svc) continue;
    for (const t of svc[direction]) seen.add(t);
  }
  return [...seen].sort((a, b) => a - b);
}

export interface Departure {
  /** Absolute moment the SeaBus leaves. */
  at: Date;
  /** Milliseconds from `now` until departure (always > 0 for upcoming). */
  msUntil: number;
}

/** Local midnight for the given date. */
function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0);
}

/**
 * The next `count` departures in the given direction from `now`. Looks across
 * the previous, current, and next service days so that after-midnight sailings
 * (which belong to the previous day's service) are handled correctly.
 */
export function nextDepartures(
  direction: Direction,
  now: Date,
  count = 4
): Departure[] {
  const upcoming: Departure[] = [];

  for (let offset = -1; offset <= 1; offset++) {
    const serviceDay = new Date(now);
    serviceDay.setDate(serviceDay.getDate() + offset);
    const base = startOfDay(serviceDay).getTime();

    for (const mins of departuresForDate(direction, serviceDay)) {
      const at = new Date(base + mins * MS_PER_MIN);
      const msUntil = at.getTime() - now.getTime();
      if (msUntil > 0) upcoming.push({ at, msUntil });
    }
  }

  upcoming.sort((a, b) => a.msUntil - b.msUntil);
  // De-dupe identical moments that can arise from the day-window overlap.
  const unique: Departure[] = [];
  for (const d of upcoming) {
    if (unique.length && unique[unique.length - 1].at.getTime() === d.at.getTime())
      continue;
    unique.push(d);
  }
  return unique.slice(0, count);
}

/** "6:01 AM", "1:22 AM" — clock time for a departure. */
export function formatClock(d: Date): string {
  let h = d.getHours();
  const m = d.getMinutes();
  const period = h < 12 ? "AM" : "PM";
  h = h % 12;
  if (h === 0) h = 12;
  return `${h}:${String(m).padStart(2, "0")} ${period}`;
}

/** "12:34" or "1:02:05" countdown from a millisecond duration. */
export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

/** Whether `now` falls inside the loaded GTFS service period. */
export function isWithinServicePeriod(now: Date): boolean {
  const key = ymd(now);
  return key >= SERVICE_PERIOD.from.replace(/-/g, "") &&
    key <= SERVICE_PERIOD.to.replace(/-/g, "");
}
