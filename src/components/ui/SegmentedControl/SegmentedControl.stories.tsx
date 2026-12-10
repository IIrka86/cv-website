import type { SegmentedOption } from './SegmentedControl';
import { SegmentedControl } from './SegmentedControl';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Section } from '@/components/ui/Section';
import { routing } from '@/i18n/routing';
import { LOCALE_ENDONYM, LOCALE_LABEL } from '@/i18n/locales';

const localeOptions: SegmentedOption[] = routing.locales.map((locale) => ({
  value: locale,
  label: LOCALE_LABEL[locale],
  href: '/',
  locale,
  lang: locale,
  srLabel: LOCALE_ENDONYM[locale],
}));

const meta = {
  component: SegmentedControl,
  args: {
    label: 'Site language',
    options: localeOptions,
    value: 'en',
  },
} satisfies Meta<typeof SegmentedControl>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TwoOptions: Story = {
  args: {
    options: localeOptions.slice(0, 2),
    value: 'ru',
  },
};

export const FourOptions: Story = {
  args: {
    options: [
      ...localeOptions,
      { value: 'de', label: 'DE', href: '#', lang: 'de', srLabel: 'Deutsch' },
    ],
    value: 'pl',
  },
};

export const OnDarkBand: Story = {
  render: (args) => (
    <Section tone="dark">
      <SegmentedControl {...args} />
    </Section>
  ),
};
