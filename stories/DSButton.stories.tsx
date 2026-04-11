import type { Meta, StoryObj } from "@storybook/react";
import { ChevronLeftIcon, PlusIcon } from "lucide-react";

import { DSButton } from "../../components/DSButton";

const meta = {
  title: "Design System/Primitives/DSButton",
  component: DSButton,
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof DSButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AllVariants: Story = {
  render: () => (
    <div className="ds-story-stack">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Primitives</p>
        <h1 className="text-2xl font-bold text-slate-900">DSButton</h1>
        <p className="text-slate-600">Core action variants for forms, navigation, and UI chrome.</p>
      </header>

      <div className="ds-story-panel">
        <p className="ds-story-caption">Actions</p>
        <div className="ds-story-row">
          <DSButton variant="primary">Primary</DSButton>
          <DSButton variant="secondary">Secondary</DSButton>
          <DSButton variant="outline">Outline</DSButton>
          <DSButton variant="ghost">Ghost</DSButton>
          <DSButton variant="destructive">Delete</DSButton>
          <DSButton variant="link">Read more</DSButton>
          <DSButton variant="secondary" size="sm">
            <ChevronLeftIcon />
            Back
          </DSButton>
          <DSButton variant="ghost" size="icon" aria-label="Add">
            <PlusIcon />
          </DSButton>
        </div>
      </div>

      <div className="ds-story-panel">
        <p className="ds-story-caption">Rail (sidebar)</p>
        <div
          className="group relative hidden h-12 overflow-hidden rounded-xl border border-slate-200 sm:block"
          data-side="left"
          data-collapsible="icon"
          data-state="expanded"
        >
          <DSButton variant="rail" aria-label="Resize panel" />
        </div>
        <p className="mt-2 text-xs text-slate-500">Resize the viewport to ≥640px to preview the rail control.</p>
      </div>
    </div>
  ),
};
