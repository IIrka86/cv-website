import React, { FC } from 'react';
import styles from './Typography.module.css';
import { clsx } from 'clsx';

export const TYPOGRAPHY_VARIANTS = [
  'display-xl',
  'display-lg',
  'heading-xl',
  'heading-lg',
  'heading-md',
  'heading-sm',
  'heading-xs',
  'stat',
  'marquee',
  'body-lg',
  'body',
  'body-strong',
  'body-sm',
  'caption',
  'small',
  'mono-label',
  'mono-md',
  'mono-sm',
  'mono-xs',
] as const;

export const TYPOGRAPHY_TONES = [
  'primary',
  'secondary',
  'muted',
  'teal',
] as const;

export type TypographyVariant = (typeof TYPOGRAPHY_VARIANTS)[number];
export type TypographyTone = (typeof TYPOGRAPHY_TONES)[number];

export interface TypographyProps extends React.ComponentPropsWithoutRef<'div'> {
  /**
   * The tag is the meaning, `variant` is the look, and they are independent:
   * `<Typography as="p" variant="heading-lg">` is a subtitle that looks like
   * a heading but is not one in the page outline
   */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  variant?: TypographyVariant;
  tone?: TypographyTone;
}

export const Typography: FC<TypographyProps> = ({
  as: Tag = 'p',
  variant = 'body',
  tone,
  className,
  ...rest
}) => {
  return (
    <Tag
      className={clsx(styles[variant], tone && styles[tone], className)}
      {...rest}
    />
  );
};
