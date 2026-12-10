import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, useTranslations } from 'next-intl';
import { routing } from '@/i18n/routing';
import { getAlternates } from '@/i18n/alternates';
import { Section } from '@/components/ui/Section';
import { Stack } from '@/components/ui/Stack';
import { Heading } from '@/components/ui/Heading';
import { Container } from '@/components/ui/Container';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return { alternates: getAlternates('/', locale) };
}

export default function Home() {
  const t = useTranslations('Common');
  return (
    <Section>
      <Container>
        <Stack gap={4}>
          <Heading as="h1" variant={'heading-xl'}>
            {t('name')}
          </Heading>
          <Heading as="h2">{t('title')}</Heading>
        </Stack>
      </Container>
    </Section>
  );
}
