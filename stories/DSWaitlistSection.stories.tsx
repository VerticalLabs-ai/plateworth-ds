import type { Meta, StoryObj } from "@storybook/react";

import { StoryShell } from "./StoryShell";
import { DSButton } from "../../components/DSButton";
import { DSCard, DSCardContent } from "../../components/DSCard";
import { DSField } from "../../components/DSField";
import { DSInput } from "../../components/DSInput";
import { DSSectionHeader } from "../../components/DSSectionHeader";

const meta = {
  title: "Design System/Marketing/DSWaitlistSection",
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
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const CaptureBlock: Story = {
  render: () => (
    <div className="mx-auto flex max-w-lg flex-col gap-8 text-center">
      <DSSectionHeader
        eyebrow="Composition"
        title="Waitlist capture"
        description="Registration + email fields inside the glass capture card, with a primary marketing CTA."
        tone="dark"
        align="center"
      />

      <DSCard variant="capture" className="text-white">
        <DSCardContent className="flex flex-col gap-5 px-0 [&:last-child]:pb-0">
          <div className="px-4 sm:px-7 md:px-8">
            <p className="text-left text-sm font-semibold text-blue-200/80">Unified capture</p>
          </div>
          <div className="flex flex-col gap-4 px-4 pb-4 sm:px-7 md:px-8">
            <DSField label="Registration" align="center">
              <DSInput variant="plate" placeholder="AB12 CDE" aria-label="Registration" />
            </DSField>
            <DSField label="Email address" align="center">
              <DSInput variant="email" placeholder="Your email address" aria-label="Email address" />
            </DSField>
            <DSButton variant="marketing" fullWidth>
              Join the waitlist
            </DSButton>
          </div>
        </DSCardContent>
      </DSCard>

      <p className="text-sm text-blue-100/50">Free · No spam · Leave anytime</p>
    </div>
  ),
};
