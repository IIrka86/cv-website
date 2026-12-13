import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import { getAlternates } from '@/i18n/alternates';
import { Section } from '@/components/ui/Section';
import { Stack } from '@/components/ui/Stack';
import { Heading } from '@/components/ui/Heading';
import { Container } from '@/components/ui/Container';
import { getCv } from '@/content';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return { alternates: getAlternates('/', locale) };
}

export default async function Home({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;

  // Narrows string to Locale, so it can index Localized fields
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const { profile } = await getCv();

  return (
    <Section>
      <Container>
        <Stack gap={4}>
          <Heading as="h1" variant={'heading-xl'}>
            {profile.name[locale]}
          </Heading>
          <Heading as="h2">{profile.title[locale]}</Heading>
        </Stack>
      </Container>
    </Section>
  );
}
