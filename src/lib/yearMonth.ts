import type { Locale } from 'next-intl';
import type { YearMonth } from '@/types/date';

// Four-digit year, two-digit month 01–12. Stricter than the YearMonth type,
// which only checks the shape at compile time
const YEAR_MONTH_PATTERN = /^(\d{4})-(0[1-9]|1[0-2])$/;

const MONTHS_PER_YEAR = 12;

export interface Duration {
  years: number;
  months: number;
}

/**
 * Turns 'YYYY-MM' into one integer: year × 12 + month − 1.
 * Month arithmetic then becomes plain addition and subtraction.
 * Returns null for anything that is not a valid 'YYYY-MM': data from the
 * database is a plain string, so the type alone does not protect it
 */
export function toMonthIndex(value: string): number | null {
  const match = YEAR_MONTH_PATTERN.exec(value);

  if (!match) {
    return null;
  }

  const [, year, month] = match;
  return Number(year) * MONTHS_PER_YEAR + Number(month) - 1;
}

/** Year and zero-based month of a month index, as Date.UTC expects them */
function splitMonthIndex(index: number): { year: number; monthIndex: number } {
  return {
    year: Math.floor(index / MONTHS_PER_YEAR),
    monthIndex: index % MONTHS_PER_YEAR,
  };
}

/** The reverse of toMonthIndex */
export function fromMonthIndex(index: number): YearMonth {
  const { year, monthIndex } = splitMonthIndex(index);
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}` as YearMonth;
}

/**
 * Shifts a month forwards (positive) or backwards (negative).
 * Null for an invalid month
 */
export function addMonths(value: YearMonth, count: number): YearMonth | null {
  const index = toMonthIndex(value);
  return index === null ? null : fromMonthIndex(index + count);
}

/**
 * The calendar month of a moment, read in UTC so the result does not
 * depend on where the code runs (a laptop, CI or Vercel).
 * Takes the moment as an argument: the caller decides what "now" is
 */
export function toYearMonth(date: Date): YearMonth {
  return fromMonthIndex(
    date.getUTCFullYear() * MONTHS_PER_YEAR + date.getUTCMonth(),
  );
}

/**
 * The current month, in UTC. Reading the clock is a side effect, so
 * components call this instead of `new Date()` in their body
 * (react-hooks/purity). With static rendering "now" is the build time
 */
export function getYearMonthNow(): YearMonth {
  return toYearMonth(new Date());
}

/**
 * Months worked from start to end, inclusive: both months count,
 * so Jan 2019 – Feb 2022 is 38 and a single month is 1.
 * Adjacent jobs (…–2022-02, 2022-03–…) then add up without a gap.
 * Null when a month is invalid or end is before start
 */
export function countMonths(start: YearMonth, end: YearMonth): number | null {
  const startIndex = toMonthIndex(start);
  const endIndex = toMonthIndex(end);

  if (startIndex === null || endIndex === null || endIndex < startIndex) {
    return null;
  }

  return endIndex - startIndex + 1;
}

/**
 * How long a job lasted, in whole years and the months left over.
 * `end: null` means the job is current and counts up to `now`.
 * Null when the dates cannot be counted (see countMonths)
 */
export function getDuration(
  start: YearMonth,
  end: YearMonth | null,
  now: YearMonth,
): Duration | null {
  const total = countMonths(start, end ?? now);

  if (total === null) {
    return null;
  }

  return {
    years: Math.floor(total / MONTHS_PER_YEAR),
    months: total % MONTHS_PER_YEAR,
  };
}

/**
 * Whole years of experience, rounded down: "7+" means at least 7,
 * so 7 years 11 months is still 7. Null when the dates cannot be counted
 */
export function getExperienceYears(
  careerStart: YearMonth,
  now: YearMonth,
): number | null {
  return getDuration(careerStart, null, now)?.years ?? null;
}

/**
 * The month and year in the page language: 'Jan 2019', 'янв. 2019 г.',
 * 'sty 2019'. The moment is built in UTC, so it is formatted in UTC too;
 * without `timeZone` it would read as the previous month west of Greenwich.
 * Null for an invalid month
 */
export function formatYearMonth(
  value: YearMonth,
  locale: Locale,
  month: 'long' | 'short' = 'short',
): string | null {
  const index = toMonthIndex(value);

  if (index === null) {
    return null;
  }

  const { year, monthIndex } = splitMonthIndex(index);
  const moment = Date.UTC(year, monthIndex);

  return new Intl.DateTimeFormat(locale, {
    month,
    year: 'numeric',
    timeZone: 'UTC',
  }).format(moment);
}
