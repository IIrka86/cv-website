import { Header } from './Header';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta = {
  component: Header,
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: 'Jane Doe',
  },
};
