/**
 * Calendar month in ISO form, e.g. '2019-01'.
 * A label, not a moment: no day, no time, no time zone.
 * The template only checks the shape, not that the month is 01–12.
 */
export type YearMonth = `${number}-${number}`;
