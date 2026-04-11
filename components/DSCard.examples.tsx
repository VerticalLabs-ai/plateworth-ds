import {
  DSCard,
  DSCardContent,
  DSCardDescription,
  DSCardFooter,
  DSCardHeader,
  DSCardOverlay,
  DSCardTitle,
} from "./DSCard";
import { DSContainer } from "./DSContainer";
import { DSSectionHeader } from "./DSSectionHeader";

export function DSCardExamples() {
  return (
    <DSContainer width="6xl" padding="page" className="py-8">
      <div className="flex flex-col gap-8">
        <DSSectionHeader
          eyebrow="DSCard"
          title="Card Surfaces"
          description="Core surface patterns extracted from the app: default UI cards, light marketing cards, cinematic dark cards, glass panels, modal shells, and legal content surfaces."
          tone="light"
          align="left"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <DSCard variant="standard">
            <DSCardHeader>
              <DSCardTitle>Standard</DSCardTitle>
              <DSCardDescription>Shared primitive card shell</DSCardDescription>
            </DSCardHeader>
            <DSCardContent>Use for default content blocks, forms, and settings panels.</DSCardContent>
            <DSCardFooter>Footer actions</DSCardFooter>
          </DSCard>

          <DSCard variant="marketing-light" size="tall" state="hoverable" className="group">
            <DSCardOverlay variant="bento-glow-primary" />
            <DSCardOverlay variant="bento-glow-secondary" />
            <DSCardOverlay variant="bento-glow-hover" />
            <div className="relative z-10 px-4 pt-4 sm:px-7 sm:pt-7 md:px-8 md:pt-8">
              <h3 className="max-w-[13ch] font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-[clamp(1.55rem,1.35rem+0.95vw,2.35rem)] font-bold leading-[1.02] tracking-[-0.05em] text-slate-900">
                Marketing light
              </h3>
              <p className="mt-3 max-w-[27ch] text-[clamp(0.94rem,0.9rem+0.2vw,1.05rem)] leading-[1.52] text-[#697586]">
                Light bento-style promotional card with layered glow overlays.
              </p>
            </div>
          </DSCard>

          <DSCard variant="marketing-dark-network" size="short">
            <div className="px-4 pt-4 sm:px-7 sm:pt-7 md:px-8 md:pt-8">
              <h3 className="font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-[clamp(1.55rem,1.35rem+0.95vw,2.35rem)] font-bold leading-[1.02] tracking-[-0.05em] text-white">
                Cinematic dark
              </h3>
              <p className="mt-3 max-w-[27ch] text-[clamp(0.94rem,0.9rem+0.2vw,1.05rem)] leading-[1.52] text-[rgba(244,246,252,0.82)]">
                Dark gradient surface used for network and timeline storytelling cards.
              </p>
            </div>
          </DSCard>

          <DSCard variant="glass" state="hoverable" className="text-white">
            <h3 className="mb-2 font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-lg font-bold tracking-[-0.045em] sm:text-xl">
              Glass
            </h3>
            <p className="text-sm leading-relaxed text-blue-100/35 sm:text-base">
              Frosted glass panel mirrored from the free feature section.
            </p>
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
            <h3 className="mb-3 text-2xl font-extrabold tracking-[-0.04em]">Legal Hero</h3>
            <p className="leading-[1.7] text-[rgba(255,255,255,0.62)]">
              Glass legal content surface extracted from the public legal page.
            </p>
          </DSCard>
        </div>
      </div>
    </DSContainer>
  );
}
