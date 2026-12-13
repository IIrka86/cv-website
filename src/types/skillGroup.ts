import type { Localized } from '@/types/localized';

/** A plain string reads the same in every locale, e.g. 'React' */
export type Skill = string | Localized;

export interface SkillGroup {
  name: Localized;
  skills: readonly Skill[];
}
