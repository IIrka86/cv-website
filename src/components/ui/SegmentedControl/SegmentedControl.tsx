import React, { FC } from 'react';
import { clsx } from 'clsx';
import { Link } from '@/i18n/navigation';
import styles from './SegmentedControl.module.css';
import { VisuallyHidden } from '@/components/ui/VisuallyHidden';
import type { Locale } from 'next-intl';

export interface SegmentedOption {
  value: string;
  label: string;
  href: string;
  locale?: Locale;
  lang?: string;
  srLabel?: string;
}

export interface SegmentedControlProps extends Omit<
  React.ComponentPropsWithoutRef<'nav'>,
  'children'
> {
  label: string;
  options: SegmentedOption[];
  value: string;
}

export const SegmentedControl: FC<SegmentedControlProps> = ({
  label,
  options,
  value,
  className,
  ...rest
}) => {
  return (
    <nav
      aria-label={label}
      className={clsx(styles.segmented, className)}
      {...rest}
    >
      {options.map((option) => (
        <Link
          key={option.value}
          href={option.href}
          hrefLang={option.lang}
          lang={option.lang}
          aria-current={option.value === value ? 'page' : undefined}
          className={styles.option}
          locale={option.locale}
        >
          {option.label}
          {option.srLabel && <VisuallyHidden>{option.srLabel}</VisuallyHidden>}
        </Link>
      ))}
    </nav>
  );
};
