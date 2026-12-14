import { Icon, ICON_NAMES, ICON_SIZES } from './Icon';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Cluster } from '@/components/ui/Cluster';
import { Stack } from '@/components/ui/Stack';
import { Typography } from '@/components/ui/Typography';

const meta = {
  component: Icon,
  args: {
    name: 'calendar',
    size: 'lg',
  },
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllNames: Story = {
  argTypes: {
    name: { control: false },
  },
  render: (args) => (
    <Cluster gap={12}>
      {ICON_NAMES.map((name) => (
        <Stack gap={4} key={name}>
          <Icon {...args} name={name} />
          <Typography variant={'small'}>{name}</Typography>
        </Stack>
      ))}
    </Cluster>
  ),
};

export const AllSizes: Story = {
  argTypes: {
    size: { control: false },
  },
  render: (args) => (
    <Cluster gap={12}>
      {ICON_SIZES.map((size) => (
        <Stack gap={4} key={size}>
          <Icon {...args} size={size} />
          <Typography variant={'small'}>{size}</Typography>
        </Stack>
      ))}
    </Cluster>
  ),
};

export const WithLabel: Story = {
  args: {
    name: 'map-pin',
    label: 'Location',
  },
};
