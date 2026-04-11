import{j as e}from"./jsx-runtime-BribashP.js";import{a,D as t}from"./DSInput-B0AjAuGT.js";import"./index-Dq4ZvVuH.js";import"./_commonjsHelpers-CqkleIqs.js";import"./utils-D5c-uS_I.js";const u={title:"Design System/Primitives/DSInput",component:a,parameters:{layout:"centered"}},l={render:()=>e.jsxs("div",{className:"ds-story-stack",children:[e.jsxs("header",{className:"space-y-1",children:[e.jsx("p",{className:"text-xs font-semibold uppercase tracking-wider text-slate-500",children:"Primitives"}),e.jsx("h1",{className:"text-2xl font-bold text-slate-900",children:"DSInput"}),e.jsx("p",{className:"text-slate-600",children:"Default field variants and states for product UI."})]}),e.jsxs("div",{className:"ds-story-panel max-w-xl",children:[e.jsx("p",{className:"ds-story-caption",children:"States"}),e.jsxs("div",{className:"flex flex-col gap-5",children:[e.jsx(t,{label:"Default input",hint:"Baseline field for standard surfaces.",tone:"light",children:e.jsx(a,{variant:"default",placeholder:"Shared UI input"})}),e.jsx(t,{label:"Small input",tone:"light",children:e.jsx(a,{variant:"default",size:"sm",placeholder:"Compact field"})}),e.jsx(t,{label:"Dark surface input",tone:"light",children:e.jsx(a,{variant:"default",surface:"dark",placeholder:"Dark surface field"})}),e.jsx(t,{label:"Invalid state",error:"This field is required",tone:"light",children:e.jsx(a,{variant:"default",state:"invalid",placeholder:"Invalid field"})})]})]})]})};var s,i,r;l.parameters={...l.parameters,docs:{...(s=l.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => <div className="ds-story-stack">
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
}`,...(r=(i=l.parameters)==null?void 0:i.docs)==null?void 0:r.source}}};const f=["AllVariants"];export{l as AllVariants,f as __namedExportsOrder,u as default};
