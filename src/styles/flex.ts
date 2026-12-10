// Values for the justify/align props of flex layouts (Stack, Cluster).
// Keep in sync with src/styles/flex.module.css: a missing class is silently
// dropped, types don't catch it because CSS module keys are typed as string.

export const JUSTIFY_VALUES = ['start', 'center', 'end', 'between'] as const;

export const ALIGN_VALUES = [
  'start',
  'center',
  'end',
  'stretch',
  'baseline',
] as const;

export type Justify = (typeof JUSTIFY_VALUES)[number];

export type Align = (typeof ALIGN_VALUES)[number];
