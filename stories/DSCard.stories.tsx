import type { Meta, StoryObj } from "@storybook/react";

import {
  DSCard,
  DSCardContent,
  DSCardDescription,
  DSCardFooter,
  DSCardHeader,
  DSCardTitle,
} from "../../components/DSCard";

const meta = {
  title: "Design System/Primitives/DSCard",
  component: DSCard,
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof DSCard>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Surfaces only — no marketing overlays, glows, or section chrome. */
export const AllVariants: Story = {
  render: () => (
    <div className="ds-story-stack">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Primitives</p>
        <h1 className="text-2xl font-bold text-slate-900">DSCard</h1>
        <p className="text-slate-600">Card surface tokens without composition overlays.</p>
      </header>

      <div className="ds-story-grid ds-story-grid-2">
        <DSCard variant="standard">
          <DSCardHeader>
            <DSCardTitle>Standard</DSCardTitle>
            <DSCardDescription>Shared primitive content card.</DSCardDescription>
          </DSCardHeader>
          <DSCardContent>Use for settings panels, forms, and basic content blocks.</DSCardContent>
          <DSCardFooter>Footer actions</DSCardFooter>
        </DSCard>

        <DSCard variant="marketing-light" size="tall" state="hoverable" className="group">
          <div className="px-4 pt-4 sm:px-7 sm:pt-7 md:px-8 md:pt-8">
            <h3 className="max-w-[13ch] font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-[clamp(1.55rem,1.35rem+0.95vw,2.35rem)] font-bold leading-[1.02] tracking-[-0.05em] text-slate-900">
              Marketing light
            </h3>
            <p className="mt-3 max-w-[27ch] text-[clamp(0.94rem,0.9rem+0.2vw,1.05rem)] leading-[1.52] text-[#697586]">
              Light marketing surface (no bento overlays in this primitive story).
            </p>
          </div>
        </DSCard>

        <DSCard variant="marketing-dark-network" size="short">
          <div className="px-4 pt-4 text-white sm:px-7 sm:pt-7 md:px-8 md:pt-8">
            <h3 className="font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-[clamp(1.55rem,1.35rem+0.95vw,2.35rem)] font-bold leading-[1.02] tracking-[-0.05em]">
              Network story card
            </h3>
            <p className="mt-3 max-w-[27ch] text-[rgba(244,246,252,0.82)]">
              Cinematic navy gradient surface.
            </p>
          </div>
        </DSCard>

        <DSCard variant="marketing-dark-sell" size="short">
          <div className="px-4 pt-4 text-white sm:px-7 sm:pt-7 md:px-8 md:pt-8">
            <h3 className="font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-[clamp(1.55rem,1.35rem+0.95vw,2.35rem)] font-bold leading-[1.02] tracking-[-0.05em]">
              Seller story card
            </h3>
            <p className="mt-3 max-w-[27ch] text-[rgba(244,246,252,0.82)]">
              Alternate dark gradient for seller-focused blocks.
            </p>
          </div>
        </DSCard>
      </div>
    </div>
  ),
};
