import type { Localized } from '@/types/localized';

export interface Location {
  /** ISO 3166-1 alpha-2, e.g. 'PL'. The name comes from Intl.DisplayNames */
  countryCode: string;
  city: Localized;
}
