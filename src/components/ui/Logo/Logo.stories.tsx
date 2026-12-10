import { Logo, LOGO_VARIANTS } from './Logo';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Section, SECTION_TONES } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Cluster } from '@/components/ui/Cluster';

const meta = {
  component: Logo,
} satisfies Meta<typeof Logo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'default',
  },
};

// Every variant on every band: switch the theme in the toolbar to see
// the default mark turn from navy to teal
export const AllVariants: Story = {
  argTypes: {
    variant: { control: false },
  },
  render: (args) => (
    <>
      {SECTION_TONES.map((tone) => (
        <Section tone={tone} key={tone}>
          <Container>
            <Cluster gap={8}>
              {LOGO_VARIANTS.map((variant) => (
                <Logo key={variant} {...args} variant={variant} />
              ))}
            </Cluster>
          </Container>
        </Section>
      ))}
    </>
  ),
};

// Standalone, outside a link: the SVG names itself
export const Standalone: Story = {
  args: {
    role: 'img',
    'aria-label': 'IK',
    'aria-hidden': false,
  },
};
