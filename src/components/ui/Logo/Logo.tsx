import React, { FC } from 'react';
import styles from './Logo.module.css';
import { clsx } from 'clsx';

export const LOGO_VARIANTS = ['default', 'light'] as const;

export type LogoVariant = (typeof LOGO_VARIANTS)[number];

export interface LogoProps extends React.ComponentPropsWithoutRef<'svg'> {
  variant?: LogoVariant;
}

/**
 * The IK mark as inline SVG: colours come from tokens, so the theme switch
 * needs no second image and causes no flash.
 *
 * Decorative by default (`aria-hidden`): it usually sits inside a link
 * whose accessible name is the person's name. Standalone, pass
 * `role="img"` and `aria-label` (and `aria-hidden={false}`).
 */
export const Logo: FC<LogoProps> = ({
  variant = 'default',
  className,
  ...rest
}) => {
  return (
    <svg
      viewBox="0 0 80 80"
      className={clsx(styles.logo, styles[variant], className)}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <rect className={styles.tile} width="80" height="80" rx="20" />
      <g className={styles.mark}>
        <rect x="22" y="24" width="7" height="32" rx="1.5" />
        <rect x="36" y="24" width="7" height="32" rx="1.5" />
        <polygon points="43,41 53.5,24 61.5,24 49,43.5" />
        <polygon points="46.5,38.5 62,56 53.5,56 42.5,43" />
      </g>
    </svg>
  );
};
