import { Section } from '@/components/ui/Section';
import Image from 'next/image';
import portrait from './portrait.webp';
import { Cluster } from '@/components/ui/Cluster';
import { Stack } from '@/components/ui/Stack';
import { Heading } from '@/components/ui/Heading';
import styles from './Hero.module.css';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { getExperienceYears, getYearMonthNow } from '@/lib/yearMonth';
import { getCv } from '@/content';
import { getLocale, getTranslations } from 'next-intl/server';

export const Hero = async () => {
  const { profile, languages } = await getCv();
  const locale = await getLocale();
  const t = await getTranslations('Hero');

  const name = profile.name[locale];
  const title = profile.title[locale];
  const country = new Intl.DisplayNames([locale], { type: 'region' }).of(
    profile.location.countryCode,
  );
  const city = profile.location.city[locale];

  const years = getExperienceYears(profile.careerStart, getYearMonthNow());

  return (
    <Section tone="hero" className={styles.heroSection} padding={'none'}>
      <Stack gap={6} className={styles.info}>
        <Cluster gap={3}>
          <Badge pulse>{t('badgeText')}</Badge>
          <Cluster className={styles.location} gap={1}>
            <Icon name={'map-pin'} size={'sm'} />
            <Text variant={'caption'} tone={'muted'}>
              {`${city}, ${country}`}
            </Text>
          </Cluster>
        </Cluster>
        <Stack gap={2}>
          <Text variant={'mono-md'} tone={'teal'}>
            {t('greeting')}
          </Text>
          <Heading as="h1" variant={'display-xl'}>
            {name}
          </Heading>
          <Heading as="p" variant={'heading-lg'} className={styles.title}>
            {title}
          </Heading>
          <Text variant={'mono-sm'} tone={'muted'}>
            {profile.heroSkills.join(' · ')}
          </Text>
        </Stack>
        <Text className={styles.aboutText} variant={'body'} tone={'secondary'}>
          {t('about')}
        </Text>
        <Cluster gap={3}>
          <ButtonLink href="/#contact" icon={'arrow-right'}>
            {t('getInTouch')}
          </ButtonLink>
          <Button variant={'ghost'} icon={'download'}>
            {t('download')}
          </Button>
        </Cluster>
        <Cluster gap={10} className={styles.bottomStat}>
          <Stack gap={3}>
            <Text variant={'stat'}>{years}</Text>
            <Text variant={'caption'} tone={'muted'}>
              {t('yearsInFront')}
            </Text>
          </Stack>
          <Stack gap={3}>
            <Text variant={'stat'}>
              {languages.map((l) => l.code.toUpperCase()).join(' · ')}
            </Text>
            <Text variant={'caption'} tone={'muted'}>
              {t('languages')}
            </Text>
          </Stack>
        </Cluster>
      </Stack>
      <Cluster className={styles.imageWrapper}>
        <Image
          preload
          className={styles.image}
          src={portrait}
          alt={t('portrait')}
          sizes="(width >= 860px) 50vw, 100vw"
        />
      </Cluster>
    </Section>
  );
};
