import type { Meta, StoryObj } from "@storybook/react";

import { StoryShell } from "./StoryShell";
import {
  DSCard,
  DSCardContent,
  DSCardDescription,
  DSCardFooter,
  DSCardHeader,
  DSCardOverlay,
  DSCardTitle,
} from "../../components/DSCard";
import { DSContainer } from "../../components/DSContainer";
import { DSSectionHeader } from "../../components/DSSectionHeader";

const meta = {
  title: "Design System/Marketing/DSCardShowcase",
  component: DSCard,
  decorators: [
    (Story) => (
      <StoryShell>
        <Story />
      </StoryShell>
    ),
  ],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof DSCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const BentoMarketingLight: Story = {
  name: "Bento · marketing light + glows",
  render: () => (
    <div className="ds-story-stack pb-8">
      <DSSectionHeader
        eyebrow="Composition"
        title="Bento-style light card"
        description="Marketing light surface with layered glow overlays (pain section context)."
        tone="dark"
        align="left"
      />
      <DSCard variant="marketing-light" size="tall" state="hoverable" className="group max-w-xl">
        <DSCardOverlay variant="bento-glow-primary" />
        <DSCardOverlay variant="bento-glow-secondary" />
        <DSCardOverlay variant="bento-glow-hover" />
        <div className="relative z-10 px-4 pt-4 sm:px-7 sm:pt-7 md:px-8 md:pt-8">
          <h3 className="max-w-[13ch] font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-[clamp(1.55rem,1.35rem+0.95vw,2.35rem)] font-bold leading-[1.02] tracking-[-0.05em] text-slate-900">
            Marketing light
          </h3>
          <p className="mt-3 max-w-[27ch] text-[clamp(0.94rem,0.9rem+0.2vw,1.05rem)] leading-[1.52] text-[#697586]">
            Light bento surface with layered promotional glow.
          </p>
        </div>
      </DSCard>
    </div>
  ),
};

export const DarkSectionSurfaces: Story = {
  name: "Dark section · glass, capture, nav, modal, legal",
  render: () => (
    <DSContainer width="6xl" padding="page" className="py-4">
      <DSSectionHeader
        eyebrow="Composition"
        title="Dark narrative surfaces"
        description="Glass, capture, nav, modal, and legal shells used across marketing sections."
        tone="dark"
        align="left"
      />
      <div className="ds-story-grid ds-story-grid-2 pt-6">
        <DSCard variant="glass" state="hoverable" className="text-white">
          <h3 className="mb-2 font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-lg font-bold tracking-[-0.045em] sm:text-xl">
            Glass surface
          </h3>
          <p className="text-sm leading-relaxed text-blue-100/35 sm:text-base">
            Frosted content panel used in the free feature section.
          </p>
        </DSCard>

        <DSCard variant="capture" className="text-white">
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200/70">
              Waitlist capture
            </p>
            <p className="text-base text-blue-50/80">
              Elevated glass shell for registration and email capture.
            </p>
          </div>
        </DSCard>

        <DSCard variant="nav" className="text-white">
          <div className="flex items-center justify-between gap-4">
            <span className="font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-lg font-black tracking-[-0.05em]">
              Plateworth
            </span>
            <span className="text-sm text-blue-100/70">Glass nav shell</span>
          </div>
        </DSCard>

        <DSCard variant="modal">
          <p className="text-[0.75rem] font-bold uppercase tracking-[0.16em] text-[rgba(147,197,253,0.82)]">
            Early access confirmed
          </p>
          <h3 className="font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-[clamp(2rem,4vw,2.5rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-white">
            You&apos;re on the list
          </h3>
        </DSCard>

        <DSCard variant="legal-hero" className="text-white">
          <h3 className="mb-3 text-2xl font-extrabold tracking-[-0.04em]">Legal hero</h3>
          <p className="leading-[1.7] text-[rgba(255,255,255,0.62)]">Frosted legal-page intro panel.</p>
        </DSCard>

        <DSCard variant="legal-section" className="text-white">
          <h3 className="mb-3 text-xl font-bold tracking-[-0.03em]">Legal section</h3>
          <p className="leading-[1.7] text-[rgba(255,255,255,0.62)]">Supporting surface for legal copy blocks.</p>
        </DSCard>
      </div>
    </DSContainer>
  ),
};

export const StandardDocumentCard: Story = {
  name: "Standard · header / content / footer",
  render: () => (
    <div className="max-w-lg">
      <DSCard variant="standard">
        <DSCardHeader>
          <DSCardTitle>Standard in hero context</DSCardTitle>
          <DSCardDescription>Same primitive structure, shown on the marketing canvas.</DSCardDescription>
        </DSCardHeader>
        <DSCardContent>Content area for comparison with live page contrast.</DSCardContent>
        <DSCardFooter>Footer</DSCardFooter>
      </DSCard>
    </div>
  ),
};
