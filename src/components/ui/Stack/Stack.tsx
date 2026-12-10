import React, { FC } from 'react';
import styles from './Stack.module.css';
import gapStyles from '@/styles/gap.module.css';
import flexStyles from '@/styles/flex.module.css';
import { clsx } from 'clsx';
import type { Space } from '@/styles/tokens/space';
import type { Align, Justify } from '@/styles/flex';

export interface StackProps extends React.ComponentPropsWithoutRef<'div'> {
  gap?: Space;
  justify?: Justify;
  align?: Align;
}

export const Stack: FC<StackProps> = ({
  gap,
  justify,
  align,
  className,
  ...rest
}) => {
  return (
    <div
      className={clsx(
        styles.stack,
        gap && gapStyles[`gap-${gap}`],
        justify && flexStyles[`justify-${justify}`],
        align && flexStyles[`align-${align}`],
        className,
      )}
      {...rest}
    />
  );
};
