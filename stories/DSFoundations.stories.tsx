import type { Meta, StoryObj } from "@storybook/react";

import { DSButton } from "../../components/DSButton";
import { DSCard, DSCardContent } from "../../components/DSCard";
import { DSContainer } from "../../components/DSContainer";
import { DSField } from "../../components/DSField";
import { DSInput } from "../../components/DSInput";

const bluePalette = [
  { label: "Blue 100", value: "#DBEAFE", text: "text-[#0F172A]", sub: "text-[#64748B]" },
  { label: "Blue 200", value: "#BFDBFE", text: "text-[#0F172A]", sub: "text-[#64748B]" },
  { label: "Blue 300", value: "#93C5FD", text: "text-[#0F172A]", sub: "text-[#64748B]" },
  { label: "Blue 400", value: "#60A5FA", text: "text-white", sub: "text-white/35" },
  { label: "Blue 500", value: "#3B82F6", text: "text-white", sub: "text-white/35" },
  { label: "Blue 600", value: "#2563EB", text: "text-white", sub: "text-white/35" },
  { label: "Blue 700", value: "#1D4ED8", text: "text-white", sub: "text-white/35" },
  { label: "Blue 800", value: "#1E3A8A", text: "text-white", sub: "text-white/35" },
];

const darkPalette = [
  { label: "Dark 900", value: "#05101F", note: "Hero" },
  { label: "Dark 800", value: "#0B1C37" },
  { label: "Dark 700", value: "#10264C" },
  { label: "Dark 600", value: "#081528" },
  { label: "Dark 500", value: "#060B18", note: "Free" },
  { label: "CTA Dark", value: "#080C14" },
  { label: "Page Base", value: "#0A0A0A" },
];

const lightPalette = [
  { label: "Light 100", value: "#F8F9FE", note: "Founder", text: "text-[#0F172A]", sub: "text-[#64748B]" },
  { label: "Light 200", value: "#F0F4FF", text: "text-[#0F172A]", sub: "text-[#64748B]" },
  { label: "Light 300", value: "#E8EDF8", note: "Pain", text: "text-[#0F172A]", sub: "text-[#64748B]" },
  { label: "System Gray", value: "#F5F7FB", text: "text-[#0F172A]", sub: "text-[#64748B]" },
];

const accentPalette = [
  { label: "Emerald", value: "#34D399", note: "Live", text: "text-[#0F172A]", sub: "text-[#64748B]" },
  { label: "Rose", value: "#FDA4AF", note: "Error", text: "text-[#0F172A]", sub: "text-[#64748B]" },
  { label: "Plate Yellow", value: "#FFD84D", text: "text-[#0F172A]", sub: "text-[#64748B]" },
  { label: "Gold", value: "#D4AF37" },
  { label: "Purple-Blue", value: "#6B8AFF" },
  { label: "Blue-Gray", value: "#9AAEE0", text: "text-[#0F172A]", sub: "text-[#64748B]" },
  { label: "Brand Muted", value: "#697586" },
];

const gradients = [
  {
    label: "Hero / CTA / Dark Cards",
    value: "linear-gradient(160deg, #05101F 0%, #0B1C37 34%, #10264C 66%, #081528 100%)",
    preview: "linear-gradient(160deg,#05101F 0%,#0B1C37 34%,#10264C 66%,#081528 100%)",
  },
  {
    label: "Pain / Bento Section",
    value: "linear-gradient(180deg, #E8EDF8 0%, #EEF2FC 35%, #F4F6FE 70%, #F8F9FF 100%)",
    preview: "linear-gradient(180deg,#E8EDF8 0%,#EEF2FC 35%,#F4F6FE 70%,#F8F9FF 100%)",
    light: true,
  },
  {
    label: "Free Section",
    value: "linear-gradient(180deg, #060B18 0%, #0A1128 50%, #060B18 100%)",
    preview: "linear-gradient(180deg,#060B18 0%,#0A1128 50%,#060B18 100%)",
  },
  {
    label: "Founder Section",
    value: "linear-gradient(180deg, #F8F9FE 0%, #F0F4FF 50%, #F8F9FE 100%)",
    preview: "linear-gradient(180deg,#F8F9FE 0%,#F0F4FF 50%,#F8F9FE 100%)",
    light: true,
  },
  {
    label: "Primary CTA Button",
    value: "linear-gradient(135deg, #1D4ED8 0%, #2563EB 54%, #5EA8FF 100%)",
    preview: "linear-gradient(135deg,#1D4ED8 0%,#2563EB 54%,#5EA8FF 100%)",
  },
  {
    label: "UK Rear Plate",
    value: "linear-gradient(180deg, #FFD84D 0%, #FFD22B 100%)",
    preview: "linear-gradient(180deg,#FFD84D 0%,#FFD22B 100%)",
    light: true,
  },
];

const spacingScale = [
  { label: "1 / 4px", width: 4, note: "Micro gaps" },
  { label: "2 / 8px", width: 8, note: "Component internal" },
  { label: "3 / 12px", width: 12, note: "Card internal (capture-card gap)" },
  { label: "4 / 16px", width: 16, note: "Standard gap (bento)" },
  { label: "6 / 24px", width: 24, note: "Section internal" },
  { label: "8 / 32px", width: 32, note: "Card padding" },
  { label: "10 / 40px", width: 40, note: "Large component padding" },
  { label: "12 / 48px", width: 48, note: "Section content" },
  { label: "20 / 80px", width: 80, note: "Section py mobile" },
  { label: "24 / 96px", width: 96, note: "Section py desktop" },
  { label: "32 / 128px", width: 128, note: "Section py large desktop" },
];

const radii = [
  { label: "4px", value: 4 },
  { label: "8px", value: 8 },
  { label: "10px (--radius)", value: 10 },
  { label: "12px", value: 12 },
  { label: "14px (btn)", value: 14 },
  { label: "16px (card)", value: 16 },
  { label: "24px (modal)", value: 24 },
  { label: "999px (pill)", value: 999 },
];

const shadowSpec = [
  {
    label: "Plate Hero LG",
    shadow:
      "inset 0 1px 1px rgba(255,255,255,0.8), 0 6px 20px rgba(0,0,0,0.25), 0 0 24px rgba(59,130,246,0.12)",
  },
  {
    label: "Bento Card",
    shadow:
      "0 2px 0 rgba(100,130,255,0.08), 0 4px 20px rgba(20,40,100,0.10), 0 1px 3px rgba(0,0,0,0.06)",
  },
  {
    label: "Pillar Card",
    shadow: "0 8px 40px rgba(0,0,0,0.35), 0 0 0 1px rgba(100,160,255,0.08)",
  },
  {
    label: "CTA Button",
    shadow: "0 10px 24px rgba(37,99,235,0.34)",
  },
  {
    label: "Success Modal",
    shadow:
      "0 32px 80px rgba(2,8,23,0.55), inset 0 1px rgba(255,255,255,0.08), 0 0 0 1px rgba(59,130,246,0.08)",
  },
];

function SectionTitle({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-8">
      <h2 className="border-b border-white/7 pb-4 font-['Epilogue',sans-serif] text-[28px] font-bold tracking-[-0.03em] text-white">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 max-w-[600px] text-[13px] leading-[1.7] text-[#697586]">{description}</p>
      ) : null}
    </div>
  );
}

function SubTitle({ children }: { children: React.ReactNode }) {
  return <div className="mb-4 mt-8 text-[12px] font-semibold uppercase tracking-[0.1em] text-white/30">{children}</div>;
}

function Swatch({
  label,
  value,
  note,
  text = "text-white",
  sub = "text-white/35",
}: {
  label: string;
  value: string;
  note?: string;
  text?: string;
  sub?: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/6">
      <div className="h-16" style={{ background: value }} />
      <div className="bg-white/4 px-3 py-2.5">
        <div className={`text-[11px] font-semibold ${text}`}>{label}</div>
        <div className={`mt-0.5 font-mono text-[10px] ${sub}`}>{note ? `${value} — ${note}` : value}</div>
      </div>
    </div>
  );
}

function TokenRow({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-[10px] border border-white/6 bg-white/3 px-4 py-2.5">
      <div className="min-w-[160px] font-mono text-[12px] text-[#60A5FA]">{name}</div>
      <div className="flex-1 font-mono text-[12px] text-white/45">{value}</div>
    </div>
  );
}

const meta = {
  title: "Design System/Foundations/DSFoundations",
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  render: () => (
    <div className="ds-spec-page">
      <DSContainer width="1200" padding="page" className="py-14 sm:py-16">
        <div className="mb-16">
          <div className="mb-4 inline-block rounded-full border border-[#60A5FA]/20 bg-[#60A5FA]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
            Design System v2.0
          </div>
          <h1 className="font-['Epilogue',sans-serif] text-[48px] font-black leading-none tracking-[-0.04em] text-white">
            Plateworth Brand & Design System
          </h1>
          <p className="mt-3 max-w-[560px] text-[15px] leading-[1.7] text-[#697586]">
            Storybook reference updated from the April 2026 v2.0 design-system export. All values shown here mirror the provided Word and HTML specs.
          </p>
        </div>

        <div className="ds-story-stack">
          <section>
            <SectionTitle title="Color" description="Blue is the primary brand color across marketing and product surfaces." />

            <SubTitle>Blue Brand Palette</SubTitle>
            <div className="ds-spec-grid ds-spec-grid-4">
              {bluePalette.map((swatch) => (
                <Swatch key={swatch.label} {...swatch} />
              ))}
            </div>

            <SubTitle>Dark Backgrounds</SubTitle>
            <div className="ds-spec-grid ds-spec-grid-4">
              {darkPalette.map((swatch) => (
                <Swatch key={swatch.label} {...swatch} />
              ))}
            </div>

            <SubTitle>Light Backgrounds</SubTitle>
            <div className="ds-spec-grid ds-spec-grid-4">
              {lightPalette.map((swatch) => (
                <Swatch key={swatch.label} {...swatch} />
              ))}
            </div>

            <SubTitle>Semantic & Accent</SubTitle>
            <div className="ds-spec-grid ds-spec-grid-4">
              {accentPalette.map((swatch) => (
                <Swatch key={swatch.label} {...swatch} />
              ))}
            </div>
          </section>

          <section>
            <SectionTitle title="Gradients" description="Section backgrounds, UI fills, and text effects extracted from the v2.0 spec." />
            <div className="ds-spec-grid ds-spec-grid-2">
              {gradients.map((gradient) => (
                <div key={gradient.label} className="overflow-hidden rounded-[14px] border border-white/6">
                  <div className="h-20" style={{ background: gradient.preview }} />
                  <div className="bg-white/3 px-4 py-3">
                    <div className={`text-[12px] font-semibold ${gradient.light ? "text-[#0F172A]" : "text-white"}`}>{gradient.label}</div>
                    <div className={`mt-1 break-all font-mono text-[10px] leading-[1.5] ${gradient.light ? "text-[#64748B]" : "text-white/35"}`}>{gradient.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <SubTitle>Text Gradient Accent</SubTitle>
            <div className="rounded-2xl border border-white/6 bg-[linear-gradient(160deg,#05101F_0%,#0B1C37_34%,#10264C_66%,#081528_100%)] p-10">
              <div className="font-['Epilogue',sans-serif] text-[48px] font-extrabold leading-none tracking-[-0.04em] text-white">
                Discover What Your
                <span className="block bg-[linear-gradient(135deg,#7DD3FC,#60A5FA_52%,#DBEAFE)] bg-clip-text italic text-transparent">
                  Private Plate
                </span>
                Is Really Worth.
              </div>
              <div className="mt-3 text-[11px] uppercase tracking-[0.1em] text-white/30">
                `.blue-gradient-text` — linear-gradient(135deg, #7DD3FC, #60A5FA 52%, #DBEAFE)
              </div>
            </div>
          </section>

          <section>
            <SectionTitle title="Typography" description="Critical display and body faces, accent fonts, and the local UK Number Plate font." />

            <SubTitle>Display — Epilogue</SubTitle>
            <div className="ds-story-stack">
              <div className="rounded-[14px] border border-white/6 bg-white/2 p-6">
                <div className="mb-3 text-[10px] uppercase tracking-[0.12em] text-white/25">Hero H1 — Epilogue 900 · clamp(2.2rem, 5.5vw + 0.5rem, 4.5rem)</div>
                <div className="max-w-[14ch] font-['Epilogue',sans-serif] text-[clamp(2.2rem,5.5vw+0.5rem,4.5rem)] font-black leading-[1.02] tracking-[-0.045em] text-white">
                  Discover What Your Plate Is Worth.
                </div>
              </div>
              <div className="rounded-[14px] border border-white/6 bg-white/2 p-6">
                <div className="mb-3 text-[10px] uppercase tracking-[0.12em] text-white/25">Section Heading — Epilogue 700 · 36px · tracking -0.05em</div>
                <div className="font-['Epilogue',sans-serif] text-[36px] font-bold leading-[1.1] tracking-[-0.05em] text-white">
                  Different plates deserve different routes.
                </div>
              </div>
              <div className="rounded-[14px] border border-white/6 bg-white/2 p-6">
                <div className="mb-3 text-[10px] uppercase tracking-[0.12em] text-white/25">Card Title — Epilogue 700 · clamp(1.55rem→2.35rem)</div>
                <div className="max-w-[13ch] font-['Epilogue',sans-serif] text-[clamp(1.55rem,1.35rem+0.95vw,2.35rem)] font-bold leading-[1.02] tracking-[-0.05em] text-white">
                  Want maximum exposure?
                </div>
              </div>
            </div>

            <SubTitle>Body — Plus Jakarta Sans</SubTitle>
            <div className="ds-story-stack">
              <div className="rounded-[14px] border border-white/6 bg-white/2 p-6">
                <div className="mb-3 text-[10px] uppercase tracking-[0.12em] text-white/25">Lead Body — Plus Jakarta Sans 400 · 17px · line-height 1.7</div>
                <div className="max-w-[560px] text-[17px] leading-[1.7] text-[rgba(244,246,252,0.82)]">
                  We built Plateworth to give plate owners a clearer, fairer way to understand how the market values their registrations.
                </div>
              </div>
              <div className="rounded-[14px] border border-white/6 bg-white/2 p-6">
                <div className="mb-3 text-[10px] uppercase tracking-[0.12em] text-white/25">Eyebrow / Kicker — Plus Jakarta Sans 600 · 10px · tracking 0.18em</div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
                  Early Access Launching May 2026
                </div>
              </div>
              <div className="rounded-[14px] border border-white/6 bg-white/2 p-6">
                <div className="mb-3 text-[10px] uppercase tracking-[0.12em] text-white/25">Caption / Fine Print — Plus Jakarta Sans 400 · 12px · brand-muted</div>
                <div className="text-[12px] text-[#697586]">Free · No spam · Leave anytime</div>
              </div>
            </div>

            <SubTitle>Accent Fonts</SubTitle>
            <div className="ds-spec-grid ds-spec-grid-2">
              <div className="rounded-[14px] border border-white/6 bg-white/2 p-6">
                <div className="mb-3 text-[10px] uppercase tracking-[0.12em] text-white/25">Instrument Serif — italic only</div>
                <div className="inline-block translate-y-[2px] font-['Instrument_Serif',serif] text-5xl italic tracking-[0.02em] text-[rgba(234,242,255,0.85)]">
                  Private Plate
                </div>
              </div>
              <div className="rounded-[14px] border border-white/6 bg-white/2 p-6">
                <div className="mb-3 text-[10px] uppercase tracking-[0.12em] text-white/25">Caveat — founder signature</div>
                <div className="font-['Caveat',cursive] text-[clamp(2rem,6vw,2.75rem)] font-semibold leading-[1.1] text-white">
                  Kit Joubert
                </div>
              </div>
            </div>

            <SubTitle>UK Number Plate Font</SubTitle>
            <div className="rounded-[14px] border border-white/6 bg-white/2 p-6">
              <div className="mb-3 text-[10px] uppercase tracking-[0.12em] text-white/25">UK Number Plate — 23px · tracking 0.08em · all-caps</div>
              <div className="inline-block rounded-[4px] bg-[linear-gradient(180deg,#FFD84D,#FFD22B)] px-5 py-2 font-['UK_Number_Plate',sans-serif] text-[23px] uppercase tracking-[0.08em] text-[#0b1220]">
                AB12 CDE
              </div>
            </div>
          </section>

          <section>
            <SectionTitle title="Spacing & Border Radius" />

            <SubTitle>Spacing Scale (base 4px)</SubTitle>
            <div className="rounded-[14px] border border-white/6 bg-white/2 p-6">
              <div className="space-y-2">
                {spacingScale.map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="h-5 rounded-[3px] bg-[linear-gradient(90deg,#1D4ED8,#60A5FA)]" style={{ width: item.width }} />
                    <div className="min-w-[72px] font-mono text-[12px] text-[#60A5FA]">{item.label}</div>
                    <div className="text-[11px] text-white/30">{item.note}</div>
                  </div>
                ))}
              </div>
            </div>

            <SubTitle>Border Radius</SubTitle>
            <div className="flex flex-wrap gap-4">
              {radii.map((item) => (
                <div key={item.label} className="text-center">
                  <div
                    className="h-[60px] w-[60px] border border-[#3B82F6]/30 bg-[#3B82F6]/20"
                    style={{ borderRadius: item.value }}
                  />
                  <div className="mt-1.5 text-[10px] text-white/30">{item.label}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle title="Shadows" description="Shown on white surfaces for clarity." />
            <div className="ds-spec-grid ds-spec-grid-3">
              {shadowSpec.map((item) => (
                <div key={item.label} className="rounded-[14px] border border-white/6 bg-white/3 p-6">
                  <div className="h-[60px] rounded-xl bg-white" style={{ boxShadow: item.shadow }} />
                  <div className="mt-3 text-[11px] font-semibold text-white">{item.label}</div>
                  <div className="mt-1 font-mono text-[9px] leading-[1.4] text-[#64748B]">{item.shadow}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle title="Glass & Blur" />
            <div className="rounded-2xl border border-white/6 bg-[linear-gradient(160deg,#05101F_0%,#0B1C37_34%,#10264C_66%,#081528_100%)] p-10">
              <div className="ds-spec-grid ds-spec-grid-3">
                <div className="rounded-2xl border border-white/7 bg-[rgba(8,18,36,0.74)] p-6 text-center [backdrop-filter:blur(16px)]">
                  <h4 className="mb-1 font-['Epilogue',sans-serif] text-base font-bold text-white">Nav Glass</h4>
                  <p className="text-[12px] text-white/60">rgba(8,18,36,0.74)<br />blur(16px)</p>
                </div>
                <div className="rounded-2xl border border-white/14 bg-white/11 p-6 text-center [backdrop-filter:blur(20px)]">
                  <h4 className="mb-1 font-['Epilogue',sans-serif] text-base font-bold text-white">Capture Card</h4>
                  <p className="text-[12px] text-white/60">rgba(255,255,255,0.11)<br />blur(20px)</p>
                </div>
                <div className="rounded-2xl border border-white/6 bg-white/3 p-6 text-center [backdrop-filter:blur(8px)]">
                  <h4 className="mb-1 font-['Epilogue',sans-serif] text-base font-bold text-white">Free Feature</h4>
                  <p className="text-[12px] text-white/60">rgba(255,255,255,0.03)<br />blur(8px)</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <SectionTitle title="Buttons" />
            <div className="rounded-2xl border border-white/6 bg-[linear-gradient(160deg,#05101F_0%,#0B1C37_34%,#10264C_66%,#081528_100%)] p-10">
              <div className="flex flex-wrap items-center gap-4">
                <DSButton variant="marketing">Join the waitlist</DSButton>
                <button className="rounded-[14px] border border-white/20 bg-transparent px-6 py-[13px] text-[16px] font-medium text-white">
                  Learn about consignment →
                </button>
                <div className="inline-flex rounded-full border border-[#60A5FA]/20 bg-[#60A5FA]/10 px-[14px] py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#60A5FA]">
                  ● Early Access
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/8 bg-white/4 text-[16px] text-white/55">
                  ↗
                </div>
              </div>
            </div>
          </section>

          <section>
            <SectionTitle title="UK Number Plates" />
            <div className="rounded-2xl border border-white/6 bg-[linear-gradient(160deg,#05101F_0%,#0B1C37_34%,#10264C_66%,#081528_100%)] p-10">
              <div className="flex flex-wrap items-center gap-6">
                <div className="text-center">
                  <div className="inline-flex items-center rounded-[4px] border border-[rgba(15,23,42,0.12)] bg-[linear-gradient(180deg,#fff,#F0F0F0)] px-5 py-2 font-['UK_Number_Plate',sans-serif] text-[28px] uppercase tracking-[0.08em] text-[#0b1220] shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_6px_20px_rgba(0,0,0,0.25),0_0_24px_rgba(59,130,246,0.12)]">
                    AB12 CDE
                  </div>
                  <div className="mt-2 text-[10px] text-white/30">Front plate (white)</div>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center rounded-[4px] border border-[rgba(15,23,42,0.12)] bg-[linear-gradient(180deg,#FFD84D,#FFD22B)] px-5 py-2 font-['UK_Number_Plate',sans-serif] text-[28px] uppercase tracking-[0.08em] text-[#0b1220] shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_6px_20px_rgba(0,0,0,0.25),0_0_24px_rgba(59,130,246,0.12)]">
                    AB12 CDE
                  </div>
                  <div className="mt-2 text-[10px] text-white/30">Rear plate (yellow)</div>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center rounded-[4px] border border-[rgba(15,23,42,0.12)] bg-[linear-gradient(180deg,#FFD84D,#FFD22B)] px-[14px] py-1.5 font-['UK_Number_Plate',sans-serif] text-[18px] uppercase tracking-[0.08em] text-[#0b1220] shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_6px_20px_rgba(0,0,0,0.25),0_0_24px_rgba(59,130,246,0.12)]">
                    AB12 CDE
                  </div>
                  <div className="mt-2 text-[10px] text-white/30">Small variant</div>
                </div>
              </div>
            </div>
            <div className="mt-3 space-y-1.5">
              <TokenRow name="Font" value='"UK Number Plate" (local TTF) — font-display: swap' />
              <TokenRow name="Letter spacing" value="0.08–0.10em depending on context" />
              <TokenRow name="Border" value="1px solid rgba(15,23,42,0.12), border-radius: 4px" />
              <TokenRow name="Shadow (hero)" value="inset 0 1px 1px rgba(255,255,255,0.8), 0 6px 20px rgba(0,0,0,0.25), 0 0 24px rgba(59,130,246,0.12)" />
            </div>
          </section>

          <section>
            <SectionTitle title="Cards" />
            <SubTitle>Bento Tile (light surface)</SubTitle>
            <div className="ds-spec-grid ds-spec-grid-2 rounded-2xl bg-[linear-gradient(180deg,#E8EDF8_0%,#EEF2FC_35%,#F4F6FE_70%,#F8F9FF_100%)] p-8">
              <DSCard variant="marketing-light">
                <div className="px-7 py-7">
                  <div className="mb-1.5 font-['Epilogue',sans-serif] text-[17px] font-semibold text-[#0F172A]">
                    Market-indexed valuation
                  </div>
                  <div className="text-[14px] leading-[1.55] text-[rgba(15,23,42,0.55)]">
                    We index 10+ years of historical UK plate sales to give you a real number.
                  </div>
                </div>
              </DSCard>
              <div className="rounded-2xl border border-[rgba(80,120,255,0.10)] bg-[linear-gradient(135deg,#EEF2FF,#E8EEFF)] p-7">
                <div className="mb-1.5 font-['Epilogue',sans-serif] text-[19px] font-bold text-[#0F172A]">
                  20+ dealer network
                </div>
                <div className="text-[14px] leading-[1.55] text-[rgba(15,23,42,0.60)]">
                  Maximum exposure without the hassle.
                </div>
              </div>
            </div>

            <SubTitle>Dark Card (network/sell)</SubTitle>
            <div className="rounded-2xl bg-[linear-gradient(160deg,#05101F_0%,#0B1C37_34%,#10264C_66%,#081528_100%)]">
              <DSCard variant="marketing-dark-network" className="rounded-2xl">
                <div className="px-8 py-8">
                  <div className="mb-3 text-[10px] uppercase tracking-[0.13em] text-[#60A5FA]">
                    Consignment to our network
                  </div>
                  <div className="mb-2 font-['Epilogue',sans-serif] text-2xl font-bold tracking-[-0.03em] text-white">
                    Agree a price. Let the network sell it.
                  </div>
                  <div className="max-w-[420px] text-[14px] leading-[1.7] text-[rgba(244,246,252,0.55)]">
                    We agree the pricing guardrails with you first, then our network markets the registration on your behalf.
                  </div>
                </div>
              </DSCard>
            </div>
          </section>

          <section>
            <SectionTitle title="Inputs & Forms" />
            <div className="rounded-2xl border border-white/6 bg-[linear-gradient(160deg,#05101F_0%,#0B1C37_34%,#10264C_66%,#081528_100%)] p-10">
              <div className="mx-auto max-w-[520px]">
                <DSCard variant="capture" className="text-white">
                  <DSCardContent className="flex flex-col gap-4 px-4 py-4 sm:px-6">
                    <DSField>
                      <DSInput variant="plate" placeholder="Enter reg" aria-label="Registration" />
                    </DSField>
                    <DSButton variant="marketing-soft">Get valuation ↗</DSButton>
                  </DSCardContent>
                </DSCard>
                <div className="mt-4 text-center text-[12px] text-white/35">Free · No spam · Leave anytime</div>
              </div>
            </div>
            <div className="mt-3 space-y-1.5">
              <TokenRow name="Wrapper bg" value="rgba(255,255,255,0.10), blur(20px)" />
              <TokenRow name="Wrapper border" value="1px solid rgba(255,255,255,0.18), radius 16px" />
              <TokenRow name="Reg input font" value="UK Number Plate or Plus Jakarta Sans 600, 20–23px, tracking 0.08em" />
              <TokenRow name="Placeholder" value="Plus Jakarta Sans 500, color rgba(255,255,255,0.58), no uppercase" />
            </div>
          </section>

          <section>
            <SectionTitle title="Navigation" />
            <div className="overflow-hidden rounded-2xl border border-white/6">
              <div className="flex items-center justify-between bg-[rgba(8,18,36,0.74)] px-8 py-4 shadow-[0_12px_32px_rgba(6,11,24,0.22),inset_0_1px_rgba(255,255,255,0.08)] [backdrop-filter:blur(16px)]">
                <div className="font-['Epilogue',sans-serif] text-[18px] font-bold text-white">Plateworth</div>
                <div className="flex items-center gap-6">
                  <div className="h-[14px] w-px bg-white/16" />
                  <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/50">Designed for Owners</div>
                  <div className="h-[14px] w-px bg-white/16" />
                  <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/50">Built by Owners</div>
                </div>
              </div>
            </div>
            <div className="mt-3 space-y-1.5">
              <TokenRow name="Background" value="rgba(8,18,36,0.74) — nav glass" />
              <TokenRow name="Backdrop" value="blur(16px)" />
              <TokenRow name="Shadow" value="0 12px 32px rgba(6,11,24,0.22), inset 0 1px rgba(255,255,255,0.08)" />
              <TokenRow name="Wordmark" value="Epilogue 700, #FFFFFF" />
              <TokenRow name="Nav labels" value="Plus Jakarta Sans 600, 11px, uppercase, tracking 0.10em, rgba(255,255,255,0.50)" />
            </div>
          </section>
        </div>
      </DSContainer>
    </div>
  ),
};
