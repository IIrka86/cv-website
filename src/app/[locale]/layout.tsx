import type { Metadata } from 'next';
import '@/styles/globals.css';
import { fontVariables } from '@/styles/tokens/fonts';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { routing } from '@/i18n/routing';
import { Header } from '@/components/sections/Header';
import { getTranslations } from 'next-intl/server';
import { getSiteUrl } from '@/lib/siteUrl';
import { getCv } from '@/content';

// Shared by every page of a locale. Canonical and hreflang are per page,
// see getAlternates
export async function generateMetadata({
  params,
}: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const { profile } = await getCv();

  const t = await getTranslations({ locale });
  const name = profile.name[locale];
  const role = profile.title[locale];

  return {
    metadataBase: getSiteUrl(),
    title: {
      default: t('Metadata.title', { name, role }),
      template: t('Metadata.titleTemplate', { name }),
    },
    description: t('Metadata.description', { name, role }),
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  params,
  children,
}: LayoutProps<'/[locale]'>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const { profile } = await getCv();

  return (
    <html lang={locale} className={fontVariables.join(' ')}>
      <body>
        <NextIntlClientProvider>
          <Header name={profile.name[locale]} />
          <main>{children}</main>
          {/* The footer will sit next to <main> */}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
