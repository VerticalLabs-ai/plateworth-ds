import type { Meta, StoryObj } from "@storybook/react";

import { DSField } from "../../components/DSField";
import { DSInput } from "../../components/DSInput";

const meta = {
  title: "Design System/Primitives/DSInput",
  component: DSInput,
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof DSInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AllVariants: Story = {
  render: () => (
    <div className="ds-story-stack">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Primitives</p>
        <h1 className="text-2xl font-bold text-slate-900">DSInput</h1>
        <p className="text-slate-600">Default field variants and states for product UI.</p>
      </header>

      <div className="ds-story-panel max-w-xl">
        <p className="ds-story-caption">States</p>
        <div className="flex flex-col gap-5">
          <DSField label="Default input" hint="Baseline field for standard surfaces." tone="light">
            <DSInput variant="default" placeholder="Shared UI input" />
          </DSField>
          <DSField label="Small input" tone="light">
            <DSInput variant="default" size="sm" placeholder="Compact field" />
          </DSField>
          <DSField label="Dark surface input" tone="light">
            <DSInput variant="default" surface="dark" placeholder="Dark surface field" />
          </DSField>
          <DSField label="Invalid state" error="This field is required" tone="light">
            <DSInput variant="default" state="invalid" placeholder="Invalid field" />
          </DSField>
        </div>
      </div>
    </div>
  ),
};
