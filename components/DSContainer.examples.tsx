import { DSCard, DSCardContent } from "./DSCard";
import { DSContainer, DSSection } from "./DSContainer";
import { DSSectionHeader } from "./DSSectionHeader";

export function DSContainerExamples() {
  return (
    <div className="flex flex-col gap-10">
      <DSContainer width="6xl" padding="page" className="py-8">
        <DSSectionHeader
          eyebrow="DSContainer"
          title="Layout System"
          description="Container widths, page gutters, and section spacing extracted from the live marketing page and legal content layout."
          tone="light"
          align="left"
        />
      </DSContainer>

      <DSSection spacing="pain" theme="light">
        <DSContainer width="1200" padding="none">
          <DSCard variant="standard">
            <DSCardContent className="pt-6">
              <h3 className="mb-2 text-lg font-semibold text-slate-900">Pain Section</h3>
              <p className="text-slate-600">`spacing=\"pain\"` with `width=\"1200\"`</p>
            </DSCardContent>
          </DSCard>
        </DSContainer>
      </DSSection>

      <DSSection spacing="value" theme="dark">
        <DSContainer width="6xl" padding="page" align="center">
          <div className="rounded-2xl border border-white/10 p-6 text-white">
            `width="6xl"` and `padding="page"` inside a dark section
          </div>
        </DSContainer>
      </DSSection>

      <DSSection spacing="cta" theme="none">
        <DSContainer width="3xl" padding="page" align="center">
          <div className="rounded-2xl bg-[#080c14] p-6 text-white">
            Centered CTA-width container
          </div>
        </DSContainer>
      </DSSection>

      <DSContainer width="legal" padding="none">
        <DSCard variant="legal-section" className="text-white">
          Legal width container
        </DSCard>
      </DSContainer>
    </div>
  );
}
