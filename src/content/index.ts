import 'server-only';
import { cache } from 'react';
import type { Cv } from '@/types/cv';
import { digitalmara } from '@/content/digitalmara';
import { instinctools } from '@/content/instinctools';
import { languages } from '@/content/languages';
import { nuance } from '@/content/nuance';
import { profile } from '@/content/profile';
import { skillGroups } from '@/content/skillGroups';
import { university } from '@/content/university';

/**
 * The single entry point for CV data. Async with nothing to await yet:
 * it keeps the contract of the database query that replaces it in phase 6.
 * `cache` runs it once per server render, however many places call it
 */
export const getCv = cache(async (): Promise<Cv> => {
  return {
    profile,
    experience: [instinctools, digitalmara, nuance],
    skillGroups,
    languages,
    university,
  };
});
