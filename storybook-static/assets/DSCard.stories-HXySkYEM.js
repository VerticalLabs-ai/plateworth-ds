import{j as e}from"./jsx-runtime-BribashP.js";import{D as s,a as n,b as l,c as o,d as c,e as p}from"./DSCard-CNmstBou.js";import"./index-Dq4ZvVuH.js";import"./_commonjsHelpers-CqkleIqs.js";import"./utils-D5c-uS_I.js";const S={title:"Design System/Primitives/DSCard",component:s,parameters:{layout:"centered"}},a={render:()=>e.jsxs("div",{className:"ds-story-stack",children:[e.jsxs("header",{className:"space-y-1",children:[e.jsx("p",{className:"text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Primitives"}),e.jsx("h1",{className:"text-2xl font-bold text-slate-900",children:"DSCard"}),e.jsx("p",{className:"text-slate-600",children:"Card surface tokens without composition overlays."})]}),e.jsxs("div",{className:"ds-story-grid ds-story-grid-2",children:[e.jsxs(s,{variant:"standard",children:[e.jsxs(n,{children:[e.jsx(l,{children:"Standard"}),e.jsx(o,{children:"Shared primitive content card."})]}),e.jsx(c,{children:"Use for settings panels, forms, and basic content blocks."}),e.jsx(p,{children:"Footer actions"})]}),e.jsx(s,{variant:"marketing-light",size:"tall",state:"hoverable",className:"group",children:e.jsxs("div",{className:"px-4 pt-4 sm:px-7 sm:pt-7 md:px-8 md:pt-8",children:[e.jsx("h3",{className:"max-w-[13ch] font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-[clamp(1.55rem,1.35rem+0.95vw,2.35rem)] font-bold leading-[1.02] tracking-[-0.05em] text-slate-900",children:"Marketing light"}),e.jsx("p",{className:"mt-3 max-w-[27ch] text-[clamp(0.94rem,0.9rem+0.2vw,1.05rem)] leading-[1.52] text-[#697586]",children:"Light marketing surface (no bento overlays in this primitive story)."})]})}),e.jsx(s,{variant:"marketing-dark-network",size:"short",children:e.jsxs("div",{className:"px-4 pt-4 text-white sm:px-7 sm:pt-7 md:px-8 md:pt-8",children:[e.jsx("h3",{className:"font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-[clamp(1.55rem,1.35rem+0.95vw,2.35rem)] font-bold leading-[1.02] tracking-[-0.05em]",children:"Network story card"}),e.jsx("p",{className:"mt-3 max-w-[27ch] text-[rgba(244,246,252,0.82)]",children:"Cinematic navy gradient surface."})]})}),e.jsx(s,{variant:"marketing-dark-sell",size:"short",children:e.jsxs("div",{className:"px-4 pt-4 text-white sm:px-7 sm:pt-7 md:px-8 md:pt-8",children:[e.jsx("h3",{className:"font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-[clamp(1.55rem,1.35rem+0.95vw,2.35rem)] font-bold leading-[1.02] tracking-[-0.05em]",children:"Seller story card"}),e.jsx("p",{className:"mt-3 max-w-[27ch] text-[rgba(244,246,252,0.82)]",children:"Alternate dark gradient for seller-focused blocks."})]})})]})]})};var t,r,i,d,m;a.parameters={...a.parameters,docs:{...(t=a.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: () => <div className="ds-story-stack">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Primitives</p>
        <h1 className="text-2xl font-bold text-slate-900">DSCard</h1>
        <p className="text-slate-600">Card surface tokens without composition overlays.</p>
      </header>

      <div className="ds-story-grid ds-story-grid-2">
        <DSCard variant="standard">
          <DSCardHeader>
            <DSCardTitle>Standard</DSCardTitle>
            <DSCardDescription>Shared primitive content card.</DSCardDescription>
          </DSCardHeader>
          <DSCardContent>Use for settings panels, forms, and basic content blocks.</DSCardContent>
          <DSCardFooter>Footer actions</DSCardFooter>
        </DSCard>

        <DSCard variant="marketing-light" size="tall" state="hoverable" className="group">
          <div className="px-4 pt-4 sm:px-7 sm:pt-7 md:px-8 md:pt-8">
            <h3 className="max-w-[13ch] font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-[clamp(1.55rem,1.35rem+0.95vw,2.35rem)] font-bold leading-[1.02] tracking-[-0.05em] text-slate-900">
              Marketing light
            </h3>
            <p className="mt-3 max-w-[27ch] text-[clamp(0.94rem,0.9rem+0.2vw,1.05rem)] leading-[1.52] text-[#697586]">
              Light marketing surface (no bento overlays in this primitive story).
            </p>
          </div>
        </DSCard>

        <DSCard variant="marketing-dark-network" size="short">
          <div className="px-4 pt-4 text-white sm:px-7 sm:pt-7 md:px-8 md:pt-8">
            <h3 className="font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-[clamp(1.55rem,1.35rem+0.95vw,2.35rem)] font-bold leading-[1.02] tracking-[-0.05em]">
              Network story card
            </h3>
            <p className="mt-3 max-w-[27ch] text-[rgba(244,246,252,0.82)]">
              Cinematic navy gradient surface.
            </p>
          </div>
        </DSCard>

        <DSCard variant="marketing-dark-sell" size="short">
          <div className="px-4 pt-4 text-white sm:px-7 sm:pt-7 md:px-8 md:pt-8">
            <h3 className="font-['Epilogue','Plus_Jakarta_Sans',system-ui,sans-serif] text-[clamp(1.55rem,1.35rem+0.95vw,2.35rem)] font-bold leading-[1.02] tracking-[-0.05em]">
              Seller story card
            </h3>
            <p className="mt-3 max-w-[27ch] text-[rgba(244,246,252,0.82)]">
              Alternate dark gradient for seller-focused blocks.
            </p>
          </div>
        </DSCard>
      </div>
    </div>
}`,...(i=(r=a.parameters)==null?void 0:r.docs)==null?void 0:i.source},description:{story:"Surfaces only — no marketing overlays, glows, or section chrome.",...(m=(d=a.parameters)==null?void 0:d.docs)==null?void 0:m.description}}};const f=["AllVariants"];export{a as AllVariants,f as __namedExportsOrder,S as default};
