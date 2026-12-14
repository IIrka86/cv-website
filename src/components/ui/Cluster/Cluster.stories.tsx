import { Cluster } from './Cluster';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Typography } from '@/components/ui/Typography';
import { SPACE_SCALE } from '@/styles/tokens/space';
import { Stack } from '@/components/ui/Stack';

const meta = {
  component: Cluster,
} satisfies Meta<typeof Cluster>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    gap: 4,
    children: (
      <>
        <Typography variant="mono-md">mono-text</Typography>
        <Typography variant="mono-md">mono-text</Typography>
      </>
    ),
  },
};

export const AllGaps: Story = {
  argTypes: { gap: { control: false } },
  render: (args) => (
    <Stack gap={8}>
      {SPACE_SCALE.map((gap) => (
        <Stack key={gap} gap={4}>
          <Typography variant="mono-label">gap {gap}</Typography>
          <Cluster {...args} gap={gap}>
            <Typography variant="mono-md">mono-text</Typography>
            <Typography variant="mono-xs">mono-text</Typography>
          </Cluster>
        </Stack>
      ))}
    </Stack>
  ),
};

export const Wrapping: Story = {
  argTypes: { gap: { control: false } },
  render: (args) => (
    <Cluster {...args} gap={10}>
      <Typography variant="mono-md">mono-text</Typography>
      <Typography variant="mono-md">mono-text</Typography>
      <Typography variant="mono-md">mono-text</Typography>
      <Typography variant="mono-md">mono-text</Typography>
      <Typography variant="mono-md">mono-text</Typography>
      <Typography variant="mono-md">mono-text</Typography>
      <Typography variant="mono-md">mono-text</Typography>
      <Typography variant="mono-md">mono-text</Typography>
      <Typography variant="mono-md">mono-text</Typography>
      <Typography variant="mono-md">mono-text</Typography>
      <Typography variant="mono-md">mono-text</Typography>
      <Typography variant="mono-md">mono-text</Typography>
      <Typography variant="mono-md">mono-text</Typography>
    </Cluster>
  ),
};
