type Month =
  | '01'
  | '02'
  | '03'
  | '04'
  | '05'
  | '06'
  | '07'
  | '08'
  | '09'
  | '10'
  | '11'
  | '12';

/**
 * Calendar month in ISO form, e.g. '2019-01'.
 * A label, not a moment: no day, no time, no time zone.
 * The month is checked (01–12, two digits); the year only has to be a number
 */
export type YearMonth = `${number}-${Month}`;
