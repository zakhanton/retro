import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{K as i,T as e}from"./iframe-DrzcAfGn.js";import{n as o,t}from"./spec-DGVJAXWM.js";import{n as a,r,t as s}from"./Button-DE53wyNX.js";import{n as c,t as l}from"./Button.spec-Cxw7oRjI.js";function u(){let[n,i]=d.useState(`m`);return f.jsx(a,{label:`Sex on file`,value:n,onChange:i,options:[{value:`f`,letter:`F`,name:`Female`},{value:`m`,letter:`M`,name:`Male`}]})}var d,f,p,m,h,g,_,v,y;function b(){return(b=n((()=>{d=i(),t(),r(),c(),f=e(),p={title:`Components/Button`,component:s,parameters:{docs:{description:{component:o(l)}}},args:{children:`Open File`,variant:`primary`,size:`m`}},m={},h={render:()=>f.jsxs(`div`,{className:`flex flex-wrap items-center gap-xl`,children:[f.jsx(s,{variant:`primary`,children:`Open File`}),f.jsx(s,{variant:`secondary`,children:`System`}),f.jsx(s,{variant:`ghost`,children:`Compare Scans`})]})},g={render:()=>f.jsxs(`div`,{className:`flex flex-wrap items-center gap-xl`,children:[f.jsx(s,{size:`s`,children:`System`}),f.jsx(s,{size:`m`,children:`System`}),f.jsx(`div`,{className:`flex h-height3 border border-line pr-xxxl`,children:f.jsx(s,{size:`bar`,children:`System`})})]})},_={render:()=>f.jsxs(`div`,{className:`flex flex-wrap items-center gap-xl`,children:[f.jsx(s,{variant:`primary`,disabled:!0,children:`Open File`}),f.jsx(s,{variant:`secondary`,disabled:!0,children:`System`}),f.jsx(s,{variant:`ghost`,disabled:!0,children:`Compare Scans`})]})},v={render:()=>f.jsx(u,{})},y=[`Default`,`Variants`,`Sizes`,`Disabled`,`Letter`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-wrap items-center gap-xl">
      <Button variant="primary">Open File</Button>
      <Button variant="secondary">System</Button>
      <Button variant="ghost">Compare Scans</Button>
    </div>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-wrap items-center gap-xl">
      <Button size="s">System</Button>
      <Button size="m">System</Button>
      <div className="flex h-height3 border border-line pr-xxxl">
        <Button size="bar">System</Button>
      </div>
    </div>
  ),
}`,...g.parameters?.docs?.source},description:{story:"`s`, `m`, and `bar` inside a `height3` bar.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-wrap items-center gap-xl">
      <Button variant="primary" disabled>Open File</Button>
      <Button variant="secondary" disabled>System</Button>
      <Button variant="ghost" disabled>Compare Scans</Button>
    </div>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ render: () => <Letters /> }`,...v.parameters?.docs?.source},description:{story:"`LetterChoice`: the selected letter has a frame and glows. Click a letter to change it.",...v.parameters?.docs?.description}}}})))()}b();export{m as Default,_ as Disabled,v as Letter,g as Sizes,h as Variants,y as __namedExportsOrder,p as default};