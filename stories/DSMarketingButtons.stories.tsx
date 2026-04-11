import type { Meta, StoryObj } from "@storybook/react";

import { StoryShell } from "./StoryShell";
import { DSButton } from "../../components/DSButton";
import { DSCard, DSCardContent } from "../../components/DSCard";
import { DSSectionHeader } from "../../components/DSSectionHeader";

const meta = {
  title: "Design System/Marketing/DSMarketingButtons",
  component: DSButton,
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
} satisfies Meta<typeof DSButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const HeroMarketingActions: Story = {
  render: () => (
    <div className="ds-story-stack text-left">
      <DSSectionHeader
        eyebrow="Marketing"
        title="CTA actions"
        description="Waitlist, soft secondary, and modal dismiss actions on dark marketing surfaces."
        tone="dark"
        align="left"
      />

      <DSCard variant="marketing-dark-network" className="max-w-lg">
        <DSCardContent className="flex flex-col gap-4 px-4 pt-6 sm:px-7 md:px-8">
          <p className="text-sm font-semibold text-blue-100/70">On network gradient</p>
          <DSButton variant="marketing" fullWidth>
            Join the waitlist
          </DSButton>
          <DSButton variant="marketing-soft">Get valuation</DSButton>
          <DSButton variant="modal">Got it, thanks</DSButton>
        </DSCardContent>
      </DSCard>
    </div>
  ),
};
