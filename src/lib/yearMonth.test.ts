import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import type { YearMonth } from '@/types/date';
import {
  addMonths,
  countMonths,
  formatYearMonth,
  fromMonthIndex,
  getDuration,
  getExperienceYears,
  getYearMonthNow,
  toMonthIndex,
  toYearMonth,
} from './yearMonth';

describe('toMonthIndex / fromMonthIndex', () => {
  it.each(['2019-01', '2021-12', '2022-02', '2026-10'] as const)(
    'round-trips %s',
    (value) => {
      const index = toMonthIndex(value);

      expect(index).not.toBeNull();
      expect(fromMonthIndex(index as number)).toBe(value);
    },
  );

  it.each([
    '2019-13',
    '2019-00',
    '2019-1',
    'abc-01',
    '1e3-01',
    '',
    '2019-01-15',
  ])('returns null for "%s"', (value) => {
    expect(toMonthIndex(value)).toBeNull();
  });
});

describe('addMonths', () => {
  it.each([
    { value: '2021-05', count: -1, expected: '2021-04' },
    { value: '2021-12', count: 1, expected: '2022-01' },
    { value: '2022-01', count: -1, expected: '2021-12' },
    { value: '2019-01', count: 38, expected: '2022-03' },
  ] as const)('$value + $count → $expected', ({ value, count, expected }) => {
    expect(addMonths(value, count)).toBe(expected);
  });
});

describe('toYearMonth', () => {
  it.each([
    { date: new Date(Date.UTC(2026, 0, 1)), expected: '2026-01' },
    { date: new Date(Date.UTC(2025, 11, 31, 23, 59)), expected: '2025-12' },
  ])('$date → $expected', ({ date, expected }) => {
    expect(toYearMonth(date)).toBe(expected);
  });
});

describe('getYearMonthNow', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('reads the current month from the clock', () => {
    vi.useFakeTimers();
    vi.setSystemTime(Date.UTC(2026, 11, 14, 12));

    expect(getYearMonthNow()).toBe('2026-12');
  });
});

describe('countMonths', () => {
  it.each([
    { start: '2022-03', end: '2022-03', expected: 1 },
    { start: '2022-03', end: '2022-04', expected: 2 },
    { start: '2021-12', end: '2022-01', expected: 2 },
    { start: '2020-03', end: '2023-02', expected: 36 },
    { start: '2019-01', end: '2022-02', expected: 38 },
  ] as const)('$start … $end → $expected', ({ start, end, expected }) => {
    expect(countMonths(start, end)).toBe(expected);
  });

  it('returns null when end is before start', () => {
    expect(countMonths('2022-02', '2022-01')).toBeNull();
  });

  it('rejects an invalid month at compile time and at run time', () => {
    // @ts-expect-error month 13 is not a YearMonth
    expect(countMonths('2019-13', '2020-01')).toBeNull();
    // @ts-expect-error a one-digit month is not a YearMonth
    expect(countMonths('2019-1', '2020-01')).toBeNull();
  });
});

describe('getDuration', () => {
  it.each([
    { start: '2019-01', end: '2022-02', expected: { years: 3, months: 2 } },
    { start: '2020-03', end: '2023-02', expected: { years: 3, months: 0 } },
    { start: '2021-05', end: '2022-01', expected: { years: 0, months: 9 } },
  ] as const)('$start … $end', ({ start, end, expected }) => {
    expect(getDuration(start, end, '2030-01')).toEqual(expected);
  });

  it('counts a current job (end: null) up to the given now', () => {
    expect(getDuration('2022-03', null, '2026-12')).toEqual({
      years: 4,
      months: 10,
    });
    expect(getDuration('2022-03', null, '2027-02')).toEqual({
      years: 5,
      months: 0,
    });
  });

  it('ignores now when the job has ended', () => {
    expect(getDuration('2019-01', '2022-02', '2026-12')).toEqual(
      getDuration('2019-01', '2022-02', '2040-06'),
    );
  });

  it('returns null when end is before start or now is before start', () => {
    expect(getDuration('2022-02', '2022-01', '2030-01')).toBeNull();
    expect(getDuration('2022-03', null, '2022-01')).toBeNull();
  });
});

describe('invalid input from untyped data', () => {
  // Simulates a plain string from the database that slipped past the type
  const broken = '2019-13' as YearMonth;

  it('returns null instead of NaN', () => {
    expect(addMonths(broken, 1)).toBeNull();
    expect(getDuration(broken, null, '2026-12')).toBeNull();
    expect(getExperienceYears(broken, '2026-12')).toBeNull();
    expect(formatYearMonth(broken, 'en')).toBeNull();
  });
});

describe('getExperienceYears', () => {
  it.each([
    { now: '2026-11', expected: 7 }, // 7 years 11 months
    { now: '2026-12', expected: 8 }, // exactly 8 years
    { now: '2019-01', expected: 0 },
  ] as const)('since 2019-01, now $now → $expected', ({ now, expected }) => {
    expect(getExperienceYears('2019-01', now)).toBe(expected);
  });
});

describe('formatYearMonth', () => {
  it.each([
    { locale: 'en', month: 'short', expected: 'Jan 2019' },
    { locale: 'en', month: 'long', expected: 'January 2019' },
    { locale: 'ru', month: 'short', expected: 'янв. 2019 г.' },
    { locale: 'ru', month: 'long', expected: 'январь 2019 г.' },
    { locale: 'pl', month: 'short', expected: 'sty 2019' },
    { locale: 'pl', month: 'long', expected: 'styczeń 2019' },
  ] as const)('$locale $month → $expected', ({ locale, month, expected }) => {
    expect(formatYearMonth('2019-01', locale, month)).toBe(expected);
  });

  it('defaults to the short month', () => {
    expect(formatYearMonth('2022-02', 'en')).toBe('Feb 2022');
  });

  describe('west of Greenwich', () => {
    const originalTz = process.env.TZ;

    beforeAll(() => {
      process.env.TZ = 'America/Los_Angeles';
    });

    afterAll(() => {
      if (originalTz === undefined) {
        delete process.env.TZ;
      } else {
        process.env.TZ = originalTz;
      }
    });

    it('keeps the month instead of sliding to the previous one', () => {
      // Guard: the time zone really changed, or this test proves nothing
      expect(new Date(Date.UTC(2019, 0)).getMonth()).toBe(11);
      expect(formatYearMonth('2019-01', 'en')).toBe('Jan 2019');
    });
  });
});
