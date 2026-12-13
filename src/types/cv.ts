import type { Company } from '@/types/company';
import type { Language } from '@/types/language';
import type { Profile } from '@/types/profile';
import type { SkillGroup } from '@/types/skillGroup';
import type { University } from '@/types/university';

/** Everything the page needs, in one object */
export interface Cv {
  profile: Profile;
  experience: readonly Company[];
  skillGroups: readonly SkillGroup[];
  languages: readonly Language[];
  university: University;
}
