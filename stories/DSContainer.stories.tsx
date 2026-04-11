import type { Meta, StoryObj } from "@storybook/react";

import { DSContainer, DSSection } from "../../components/DSContainer";

const meta = {
  title: "Design System/Primitives/DSContainer",
  component: DSContainer,
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof DSContainer>;

export default meta;

type Story = StoryObj<typeof meta>;

function Placeholder({ label }: { label: string }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white/80 px-4 py-6 text-sm text-slate-700">
      {label}
    </div>
  );
}

export const AllVariants: Story = {
  render: () => (
    <div className="ds-story-stack">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Primitives</p>
        <h1 className="text-2xl font-bold text-slate-900">DSContainer</h1>
        <p className="text-slate-600">Widths, padding scale, section spacing, and alignment — layout only.</p>
      </header>

      <DSSection spacing="pain" theme="light">
        <DSContainer width="1200" padding="none">
          <Placeholder label='width="1200" · padding="none" · section spacing="pain"' />
        </DSContainer>
      </DSSection>

      <DSSection spacing="value" theme="none">
        <DSContainer width="6xl" padding="page" align="center">
          <Placeholder label='width="6xl" · padding="page" · align="center"' />
        </DSContainer>
      </DSSection>

      <DSSection spacing="cta" theme="none">
        <DSContainer width="3xl" padding="page" align="center">
          <Placeholder label='width="3xl" · padding="page" · narrow CTA column' />
        </DSContainer>
      </DSSection>

      <DSContainer width="hero" padding="hero" align="center" className="pb-4">
        <Placeholder label='width="hero" · padding="hero"' />
      </DSContainer>

      <DSContainer width="legal" padding="none">
        <Placeholder label='width="legal" · padding="none"' />
      </DSContainer>
    </div>
  ),
};
