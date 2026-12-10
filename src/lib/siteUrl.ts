import 'server-only';

/**
 * Absolute origin of the site, for `metadataBase`: canonical and hreflang
 * URLs must be absolute, while pages write them as paths.
 *
 * - Vercel production: the project's production domain. Vercel points it
 *   at the custom domain once one is added (T7.6), no code change needed.
 * - Vercel preview: the URL of this deployment, so previews link to
 *   themselves rather than to production.
 * - Anywhere else (local build, CI): localhost.
 *
 * Read at build time, so pages stay static.
 */
export function getSiteUrl(): URL {
  const host =
    process.env.VERCEL_ENV === 'production'
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : process.env.VERCEL_URL;

  if (host) {
    return new URL(`https://${host}`);
  }

  return new URL(`http://localhost:${process.env.PORT ?? 3000}`);
}
