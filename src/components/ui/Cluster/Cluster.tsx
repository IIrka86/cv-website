import React, { FC } from 'react';
import styles from './Cluster.module.css';
import gapStyles from '@/styles/gap.module.css';
import flexStyles from '@/styles/flex.module.css';
import { clsx } from 'clsx';
import type { Space } from '@/styles/tokens/space';
import type { Align, Justify } from '@/styles/flex';

export interface ClusterProps extends React.HTMLAttributes<HTMLElement> {
  gap?: Space;
  justify?: Justify;
  align?: Align;
  as?: 'div' | 'ul' | 'ol';
}

export const Cluster: FC<ClusterProps> = ({
  gap,
  justify,
  align = 'center',
  as: Tag = 'div',
  className,
  ...rest
}) => {
  const isList = Tag === 'ol' || Tag === 'ul';

  return (
    <Tag
      className={clsx(
        styles.cluster,
        gap && gapStyles[`gap-${gap}`],
        justify && flexStyles[`justify-${justify}`],
        flexStyles[`align-${align}`],
        isList && styles.list,
        className,
      )}
      // Safari/VoiceOver drops list semantics when list-style is none
      role={isList ? 'list' : undefined}
      {...rest}
    />
  );
};
