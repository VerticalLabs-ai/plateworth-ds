import { DSCard, DSCardContent } from "./DSCard";
import { DSContainer } from "./DSContainer";
import { DSField } from "./DSField";
import { DSInput } from "./DSInput";
import { DSSectionHeader } from "./DSSectionHeader";

export function DSInputExamples() {
  return (
    <DSContainer width="5xl" padding="page" className="py-8">
      <div className="flex flex-col gap-8">
        <DSSectionHeader
          eyebrow="DSInput"
          title="Input Variants"
          description="Default form inputs plus the mirrored registration and waitlist email fields from the marketing flow."
          tone="light"
          align="left"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <DSCard variant="standard">
            <DSCardContent className="flex flex-col gap-5 pt-6">
              <h3 className="text-lg font-semibold text-slate-900">Default Input</h3>
              <DSField label="Shared UI input" tone="light" align="left">
                <DSInput variant="default" placeholder="Shared UI input" />
              </DSField>
              <DSField label="Invalid state" tone="light" align="left" error="This field is required">
                <DSInput variant="default" state="invalid" placeholder="Invalid input" />
              </DSField>
            </DSCardContent>
          </DSCard>

          <DSCard variant="marketing-dark-network" size="short">
            <DSCardContent className="flex flex-col gap-5 px-4 pt-6 sm:px-7 md:px-8">
              <h3 className="font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-2xl font-bold tracking-[-0.045em] text-white">
                Marketing Inputs
              </h3>
              <DSField label="Registration" align="center">
                <DSInput variant="plate" placeholder="Enter reg" aria-label="Registration" />
              </DSField>
              <DSField label="Email address" align="center">
                <DSInput variant="email" placeholder="Your email address" aria-label="Email address" />
              </DSField>
            </DSCardContent>
          </DSCard>
        </div>
      </div>
    </DSContainer>
  );
}
