import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{T as o}from"./iframe-CJneQKV8.js";import{n as e,t}from"./spec-DGVJAXWM.js";import{i,n as a,r,t as s}from"./Checkbox-CUkiRgqY.js";import{n as c,t as l}from"./Checkbox.spec-Z4yk62dc.js";var u,d,f,p,m,h;function g(){return(g=n((()=>{t(),r(),c(),u=o(),d={title:`Components/Checkbox`,component:s,parameters:{docs:{description:{component:e(l)}}},args:{label:`Memory Test`}},f={},p={render:()=>u.jsx(`div`,{className:`flex flex-wrap gap-xxxl`,children:Object.keys(i).map(n=>u.jsxs(`span`,{className:`flex items-center gap-l text-body text-on-surface-muted`,children:[u.jsx(s,{label:`Memory Test`,defaultMark:n}),i[n]]},n))})},m={render:()=>u.jsxs(`div`,{className:`flex flex-wrap items-center gap-xxxl`,children:[u.jsx(a,{type:`cross`,tone:`danger`,label:`Refused`}),u.jsx(a,{type:`cross`,tone:`faded`,label:`Refusal withdrawn`}),u.jsx(a,{type:`slash`,label:`One warning`}),u.jsx(a,{type:`slash`,count:3,label:`Three warnings`}),u.jsx(a,{type:`check`,label:`Confirmed`})]})},h=[`Default`,`Marks`,`LooseMarks`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source},description:{story:`Click it to go through the four marks.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-wrap gap-xxxl">
      {(Object.keys(markNames) as MarkType[]).map((mark) => (
        <span key={mark} className="flex items-center gap-l text-body text-on-surface-muted">
          <Checkbox label="Memory Test" defaultMark={mark} />
          {markNames[mark]}
        </span>
      ))}
    </div>
  ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-wrap items-center gap-xxxl">
      <Mark type="cross" tone="danger" label="Refused" />
      <Mark type="cross" tone="faded" label="Refusal withdrawn" />
      <Mark type="slash" label="One warning" />
      <Mark type="slash" count={3} label="Three warnings" />
      <Mark type="check" label="Confirmed" />
    </div>
  ),
}`,...m.parameters?.docs?.source},description:{story:"`Mark`: put straight into a cell, without a box.",...m.parameters?.docs?.description}}}})))()}g();export{f as Default,m as LooseMarks,p as Marks,h as __namedExportsOrder,d as default};