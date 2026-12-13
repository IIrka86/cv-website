import type { Localized } from '@/types/localized';
import type { Location } from '@/types/location';

export interface University {
  name: Localized;
  degree: Localized;
  location: Location;
  startYear: number;
  endYear: number;
}
