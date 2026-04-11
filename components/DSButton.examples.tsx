import { ChevronLeftIcon, PlusIcon } from "lucide-react";

import { DSButton } from "./DSButton";
import { DSCard, DSCardContent } from "./DSCard";
import { DSContainer } from "./DSContainer";
import { DSSectionHeader } from "./DSSectionHeader";

export function DSButtonExamples() {
  return (
    <DSContainer width="5xl" padding="page" className="py-8">
      <div className="flex flex-col gap-8">
        <DSSectionHeader
          eyebrow="DSButton"
          title="Button Variants"
          description="Portable button styles mirrored from the current app: primitive actions, marketing CTAs, modal confirmation, and rail toggle."
          tone="light"
          align="left"
        />

        <div className="grid gap-6 md:grid-cols-2">
          <DSCard variant="standard">
            <DSCardContent className="pt-6">
              <h3 className="mb-4 text-lg font-semibold text-slate-900">Primitive</h3>
              <div className="flex flex-wrap items-center gap-4">
                <DSButton variant="primary">Primary</DSButton>
                <DSButton variant="outline">Outline</DSButton>
                <DSButton variant="ghost" size="icon" aria-label="Add item">
                  <PlusIcon />
                </DSButton>
                <DSButton variant="destructive">Delete</DSButton>
                <DSButton variant="link">Read more</DSButton>
                <DSButton variant="secondary" size="sm">
                  <ChevronLeftIcon />
                  Previous
                </DSButton>
              </div>
            </DSCardContent>
          </DSCard>

          <DSCard variant="standard">
            <DSCardContent className="pt-6">
              <h3 className="mb-4 text-lg font-semibold text-slate-900">Marketing</h3>
              <div className="flex flex-col gap-4">
                <DSButton variant="marketing" fullWidth>
                  Join the waitlist
                </DSButton>
                <div>
                  <DSButton variant="marketing-soft">Get valuation</DSButton>
                </div>
                <DSButton variant="modal">Got it, thanks</DSButton>
              </div>
            </DSCardContent>
          </DSCard>
        </div>

        <DSCard variant="standard">
          <DSCardContent className="pt-6">
            <h3 className="mb-4 text-lg font-semibold text-slate-900">Specialized</h3>
            <div className="relative hidden h-12 overflow-hidden rounded-xl border border-slate-200 sm:block">
              <DSButton variant="rail" />
            </div>
          </DSCardContent>
        </DSCard>
      </div>
    </DSContainer>
  );
}
