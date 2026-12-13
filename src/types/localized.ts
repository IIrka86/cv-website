import type { Locale } from 'next-intl';

/**
 * One value per site locale. The keys come from `routing.locales`,
 * so adding a locale turns every missing translation into a type error.
 */
export type Localized<T = string> = Readonly<Record<Locale, T>>;
