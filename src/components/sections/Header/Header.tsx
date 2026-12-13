import React, { FC } from 'react';
import styles from './Header.module.css';
import { clsx } from 'clsx';
import { Logo } from '@/components/ui/Logo';
import {
  SegmentedControl,
  SegmentedOption,
} from '@/components/ui/SegmentedControl';
import { Container } from '@/components/ui/Container';
import { Cluster } from '@/components/ui/Cluster';
import { LOCALE_ENDONYM, LOCALE_LABEL } from '@/i18n/locales';
import { useLocale, useTranslations } from 'next-intl';
import { routing } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { SECTION_IDS } from '@/components/sections/sectionIds';

export interface HeaderProps extends React.ComponentPropsWithoutRef<'header'> {
  /** Already in the page language */
  name: string;
}

export const localeOptions: SegmentedOption[] = routing.locales.map(
  (locale) => ({
    value: locale,
    label: LOCALE_LABEL[locale],
    href: '/',
    locale,
    lang: locale,
    srLabel: LOCALE_ENDONYM[locale],
  }),
);

export const Header: FC<HeaderProps> = ({ name, className, ...rest }) => {
  const locale = useLocale();
  const t = useTranslations('Header');

  return (
    <header className={clsx(styles.header, className)} {...rest}>
      <Container>
        <Cluster justify="between" className={styles.headerContent}>
          <Link href="/" className={styles.brand}>
            <Logo />
            <span className={styles.logoName}>{name}</span>
          </Link>
          <nav className={styles.nav} aria-label={t('navLabel')}>
            <Cluster as={'ul'} gap={6}>
              {SECTION_IDS.map((id) => (
                <li key={id}>
                  <Link href={`/#${id}`} className={styles.navLink}>
                    {t(`nav.${id}`)}
                  </Link>
                </li>
              ))}
            </Cluster>
          </nav>
          <SegmentedControl
            label={t('languages')}
            options={localeOptions}
            value={locale}
          />
        </Cluster>
      </Container>
    </header>
  );
};
