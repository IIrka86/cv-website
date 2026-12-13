import type { YearMonth } from '@/types/date';
import type { Localized } from '@/types/localized';
import type { Location } from '@/types/location';

export interface Profile {
  name: Localized;
  title: Localized;
  description: Localized;
  about: Localized;
  careerStart: YearMonth;
  location: Location;
  heroSkills: readonly string[];
  marqueeSkills: readonly string[];
}
