import type { YearMonth } from '@/types/date';
import type { Localized } from '@/types/localized';
import type { Location } from '@/types/location';

export interface Project {
  /** Slug, unique across all projects: it becomes an HTML id */
  id: string;
  name: string;
  description: Localized;
  responsibilities: readonly Localized[];
  stack: readonly string[];
}

export interface Company {
  /** Slug, unique across all companies: it becomes an HTML id */
  id: string;
  name: string;
  description: Localized;
  role: Localized;
  location: Location;
  start: YearMonth;
  /** null while still working there */
  end: YearMonth | null;
  visible: boolean;
  /**
   * Id of the company this one was split off from. While this company is
   * visible, that company's period ends at this one's start; while it is
   * hidden, that company keeps its full period
   */
  splitFrom: string | null;
  projects: readonly Project[];
}
