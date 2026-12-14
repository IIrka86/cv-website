import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import { getAlternates } from '@/i18n/alternates';
import { Hero } from '@/components/sections/Hero';
import { Marquee } from '@/components/sections/Marquee';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return { alternates: getAlternates('/', locale) };
}

export default async function Home() {
  return (
    <>
      <Hero />
      <Marquee />
    </>
  );
}
