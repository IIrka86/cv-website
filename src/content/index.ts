import type { Cv } from '@/types/cv';
import { digitalmara } from '@/content/digitalmara';
import { instinctools } from '@/content/instinctools';
import { languages } from '@/content/languages';
import { nuance } from '@/content/nuance';
import { profile } from '@/content/profile';
import { skillGroups } from '@/content/skillGroups';
import { university } from '@/content/university';

export async function getCv(): Promise<Cv> {
  return {
    profile,
    experience: [instinctools, digitalmara, nuance],
    skillGroups,
    languages,
    university,
  };
}
