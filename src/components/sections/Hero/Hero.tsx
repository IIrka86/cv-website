import { Section } from '@/components/ui/Section';
import Image from 'next/image';
import portrait from './portrait.webp';
import { Cluster } from '@/components/ui/Cluster';
import { Stack } from '@/components/ui/Stack';
import { Typography } from '@/components/ui/Typography';
import styles from './Hero.module.css';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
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
  const visibleLanguages = languages.filter((language) => language.visible);

  return (
    <Section tone="hero" className={styles.heroSection} padding={'none'}>
      <Stack gap={6} className={styles.info}>
        <Cluster gap={3}>
          <Badge pulse>{t('badgeText')}</Badge>
          <Cluster className={styles.location} gap={1}>
            <Icon name={'map-pin'} size={'sm'} />
            <Typography variant={'caption'} tone={'muted'}>
              {`${city}, ${country}`}
            </Typography>
          </Cluster>
        </Cluster>
        <Stack gap={2}>
          <Typography variant={'mono-md'} tone={'teal'}>
            {t('greeting')}
          </Typography>
          <Typography as="h1" variant={'display-xl'}>
            {name}
          </Typography>
          <Typography variant={'heading-lg'} className={styles.title}>
            {title}
          </Typography>
          <Typography variant={'mono-sm'} tone={'muted'}>
            {profile.heroSkills.join(' · ')}
          </Typography>
        </Stack>
        <Typography className={styles.aboutText} tone={'secondary'}>
          {profile.description[locale]}
        </Typography>
        <Cluster gap={3}>
          <ButtonLink href="/#contact" icon={'arrow-right'}>
            {t('getInTouch')}
          </ButtonLink>
          <Button variant={'ghost'} icon={'download'}>
            {t('download')}
          </Button>
        </Cluster>
        <Cluster gap={10} className={styles.bottomStat}>
          {years !== null && (
            <Stack gap={3}>
              <Typography variant={'stat'}>{years}</Typography>
              <Typography variant={'caption'} tone={'muted'}>
                {t('yearsInFront', { count: years })}
              </Typography>
            </Stack>
          )}
          <Stack gap={3}>
            <Typography variant={'stat'}>
              {visibleLanguages
                .map((language) => language.code.toUpperCase())
                .join(' · ')}
            </Typography>
            <Typography variant={'caption'} tone={'muted'}>
              {t('languages')}
            </Typography>
          </Stack>
        </Cluster>
      </Stack>
      <Cluster className={styles.imageWrapper}>
        <Image
          preload
          className={styles.image}
          src={portrait}
          alt={t('portrait', { name })}
          sizes="(width >= 860px) 50vw, 100vw"
        />
      </Cluster>
    </Section>
  );
};
