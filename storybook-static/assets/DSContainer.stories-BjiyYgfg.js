import{j as e}from"./jsx-runtime-BribashP.js";import{D as a,a as i}from"./DSContainer-CnVLD9gi.js";import"./index-Dq4ZvVuH.js";import"./_commonjsHelpers-CqkleIqs.js";import"./utils-D5c-uS_I.js";const x={title:"Design System/Primitives/DSContainer",component:a,parameters:{layout:"centered"}};function n({label:r}){return e.jsx("div",{className:"rounded-lg border border-dashed border-slate-300 bg-white/80 px-4 py-6 text-sm text-slate-700",children:r})}const t={render:()=>e.jsxs("div",{className:"ds-story-stack",children:[e.jsxs("header",{className:"space-y-1",children:[e.jsx("p",{className:"text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Primitives"}),e.jsx("h1",{className:"text-2xl font-bold text-slate-900",children:"DSContainer"}),e.jsx("p",{className:"text-slate-600",children:"Widths, padding scale, section spacing, and alignment — layout only."})]}),e.jsx(i,{spacing:"pain",theme:"light",children:e.jsx(a,{width:"1200",padding:"none",children:e.jsx(n,{label:'width="1200" · padding="none" · section spacing="pain"'})})}),e.jsx(i,{spacing:"value",theme:"none",children:e.jsx(a,{width:"6xl",padding:"page",align:"center",children:e.jsx(n,{label:'width="6xl" · padding="page" · align="center"'})})}),e.jsx(i,{spacing:"cta",theme:"none",children:e.jsx(a,{width:"3xl",padding:"page",align:"center",children:e.jsx(n,{label:'width="3xl" · padding="page" · narrow CTA column'})})}),e.jsx(a,{width:"hero",padding:"hero",align:"center",className:"pb-4",children:e.jsx(n,{label:'width="hero" · padding="hero"'})}),e.jsx(a,{width:"legal",padding:"none",children:e.jsx(n,{label:'width="legal" · padding="none"'})})]})};var l,d,s;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => <div className="ds-story-stack">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Primitives</p>
        <h1 className="text-2xl font-bold text-slate-900">DSContainer</h1>
        <p className="text-slate-600">Widths, padding scale, section spacing, and alignment — layout only.</p>
      </header>

      <DSSection spacing="pain" theme="light">
        <DSContainer width="1200" padding="none">
          <Placeholder label='width="1200" · padding="none" · section spacing="pain"' />
        </DSContainer>
      </DSSection>

      <DSSection spacing="value" theme="none">
        <DSContainer width="6xl" padding="page" align="center">
          <Placeholder label='width="6xl" · padding="page" · align="center"' />
        </DSContainer>
      </DSSection>

      <DSSection spacing="cta" theme="none">
        <DSContainer width="3xl" padding="page" align="center">
          <Placeholder label='width="3xl" · padding="page" · narrow CTA column' />
        </DSContainer>
      </DSSection>

      <DSContainer width="hero" padding="hero" align="center" className="pb-4">
        <Placeholder label='width="hero" · padding="hero"' />
      </DSContainer>

      <DSContainer width="legal" padding="none">
        <Placeholder label='width="legal" · padding="none"' />
      </DSContainer>
    </div>
}`,...(s=(d=t.parameters)==null?void 0:d.docs)==null?void 0:s.source}}};const m=["AllVariants"];export{t as AllVariants,m as __namedExportsOrder,x as default};
