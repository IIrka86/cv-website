import {
  Typography,
  TYPOGRAPHY_TONES,
  TYPOGRAPHY_VARIANTS,
} from './Typography';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta = {
  component: Typography,
  args: {
    as: 'p',
    children: 'Typography',
  },
} satisfies Meta<typeof Typography>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'body',
  },
};

export const Heading: Story = {
  args: {
    as: 'h2',
    variant: 'heading-md',
    children: 'Heading',
  },
};

export const AllVariants: Story = {
  argTypes: {
    variant: { control: false },
    tone: { control: false },
  },
  render: (args) => (
    <div>
      {TYPOGRAPHY_VARIANTS.map((variant) => (
        <Typography key={variant} {...args} variant={variant}>
          {variant}
        </Typography>
      ))}
    </div>
  ),
};

export const AllTones: Story = {
  argTypes: {
    variant: { control: false },
    tone: { control: false },
  },
  render: (args) => (
    <div>
      {TYPOGRAPHY_TONES.map((tone) => (
        <Typography key={tone} {...args} tone={tone}>
          {tone}
        </Typography>
      ))}
    </div>
  ),
};
