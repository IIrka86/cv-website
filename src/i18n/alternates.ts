import type { Metadata } from 'next';
import type { Locale } from 'next-intl';
import { routing } from './routing';
import { getPathname } from './navigation';

/**
 * Canonical and hreflang links of one page, as paths: `metadataBase` in the
 * root layout makes them absolute.
 *
 * - canonical: the page in its own locale, so translations aren't treated
 *   as duplicates of one version.
 * - languages: the same full set on every locale version, itself included,
 *   because Google ignores hreflang pairs that don't link back.
 * - x-default: the path without a locale, where the proxy picks the
 *   visitor's language.
 *
 * Per page, not in the layout: a canonical inherited from the layout would
 * mark every other page as a duplicate of the home page.
 */
export function getAlternates(
  href: string,
  locale: Locale,
): NonNullable<Metadata['alternates']> {
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, getPathname({ href, locale: l })]),
  );

  return {
    canonical: getPathname({ href, locale }),
    languages: { ...languages, 'x-default': href },
  };
}
