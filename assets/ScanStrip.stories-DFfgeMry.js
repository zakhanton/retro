import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{K as i,T as e}from"./iframe-DrzcAfGn.js";import{n as s,t}from"./spec-DGVJAXWM.js";import{_,o,r,v}from"./caseFile-B9is0TPo.js";import{n as l,t as u}from"./ScanStrip.spec-PRCoAFVT.js";function d(){let[n,i]=f.useState(4);return p.jsx(_,{scans:o,label:`Fingerprints`,selected:n,onSelect:i})}var f,p,m,h,g,a,c,y;function b(){return(b=n((()=>{f=i(),t(),r(),v(),l(),p=e(),m={title:`Components/ScanStrip`,component:_,parameters:{docs:{description:{component:s(u)}}},args:{scans:o,label:`Fingerprints`}},h={},g={render:()=>p.jsx(d,{})},a={render:n=>p.jsx(`div`,{"data-tone":`cyan`,className:`bg-surface p-xxl`,children:p.jsx(_,{...n})})},c={render:n=>p.jsx(`div`,{className:`@container w-96 max-w-full`,children:p.jsx(_,{...n})})},y=[`Default`,`Selection`,`Cyan`,`Narrow`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ render: () => <Selectable /> }`,...g.parameters?.docs?.source},description:{story:"With `onSelect`: click a print to select it.",...g.parameters?.docs?.description}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div data-tone="cyan" className="bg-surface p-xxl">
      <ScanStrip {...args} />
    </div>
  ),
}`,...a.parameters?.docs?.source},description:{story:`In the Cyan tone the same images are printed in its lighter ink.`,...a.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div className="@container w-96 max-w-full">
      <ScanStrip {...args} />
    </div>
  ),
}`,...c.parameters?.docs?.source},description:{story:`Narrow (384px): five cells per row.`,...c.parameters?.docs?.description}}}})))()}b();export{a as Cyan,h as Default,c as Narrow,g as Selection,y as __namedExportsOrder,m as default};