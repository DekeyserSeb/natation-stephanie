import { locations, season, vacations, holidays } from './site';

const WEEKDAYS: Record<string, number> = {
  Dimanche: 0, Lundi: 1, Mardi: 2, Mercredi: 3, Jeudi: 4, Vendredi: 5, Samedi: 6,
};

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

export interface Lesson {
  location: string;
  locationId: string;
  times: string[];
}

export interface CalendarDay {
  date: string;
  day: number;
  /** Jour du mois courant, sinon cellule vide de remplissage */
  inMonth: boolean;
  outOfSeason: boolean;
  lessons: Lesson[];
  closed?: string;
}

export interface CalendarMonth {
  key: string;
  title: string;
  lessonCount: number;
  weeks: CalendarDay[][];
}

const iso = (d: Date) => d.toISOString().slice(0, 10);
const utc = (s: string) => new Date(`${s}T00:00:00Z`);

function closure(date: string): string | undefined {
  const v = vacations.find((x) => date >= x.from && date <= x.to);
  if (v) return v.name;
  return holidays.find((h) => h.date === date)?.name;
}

function lessonsFor(weekday: number): Lesson[] {
  return locations
    .map((l) => ({
      location: l.name,
      locationId: l.id,
      times: l.slots.filter((s) => WEEKDAYS[s.day] === weekday).map((s) => s.time),
    }))
    .filter((l) => l.times.length > 0);
}

export function buildCalendar(): CalendarMonth[] {
  const start = utc(season.start);
  const end = utc(season.end);
  const months: CalendarMonth[] = [];

  for (let y = start.getUTCFullYear(), m = start.getUTCMonth(); y < end.getUTCFullYear() || (y === end.getUTCFullYear() && m <= end.getUTCMonth()); m++) {
    if (m > 11) { m = 0; y++; }
    const first = new Date(Date.UTC(y, m, 1));
    const daysInMonth = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    const offset = (first.getUTCDay() + 6) % 7; // semaine commençant le lundi
    const cells: CalendarDay[] = [];
    let lessonCount = 0;

    for (let i = 0; i < offset; i++) cells.push({ date: '', day: 0, inMonth: false, outOfSeason: true, lessons: [] });

    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(Date.UTC(y, m, d));
      const date = iso(dt);
      const outOfSeason = dt < start || dt > end;
      const closed = outOfSeason ? undefined : closure(date);
      const lessons = outOfSeason || closed ? [] : lessonsFor(dt.getUTCDay());
      if (lessons.length) lessonCount += 1;
      cells.push({ date, day: d, inMonth: true, outOfSeason, lessons, closed });
    }

    while (cells.length % 7) cells.push({ date: '', day: 0, inMonth: false, outOfSeason: true, lessons: [] });

    const weeks: CalendarDay[][] = [];
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

    months.push({
      key: `${y}-${String(m + 1).padStart(2, '0')}`,
      title: `${MONTHS[m][0].toUpperCase()}${MONTHS[m].slice(1)} ${y}`,
      lessonCount,
      weeks,
    });
  }
  return months;
}
