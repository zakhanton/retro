import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{T as c}from"./iframe-CJneQKV8.js";import{n as e,t}from"./spec-DGVJAXWM.js";import{H as s,V as a,i,o,r}from"./caseFile-pQ6MgIcL.js";import{n as l,t as u}from"./Bitmap.spec-Cz_itIJc.js";var d,f,p,m,h,g,_,v;function y(){return(y=n((()=>{t(),r(),s(),l(),d=c(),f={title:`Components/Bitmap`,component:a,parameters:{docs:{description:{component:e(u)}}},args:{...i.front,variant:`photo`,shades:4,dot:2,className:`h-96 w-52`}},p={},m={render:n=>d.jsx(`div`,{className:`flex flex-wrap gap-xl`,children:[4,3,2].map(c=>d.jsx(a,{...n,...i.profile,shades:c},c))})},h={render:n=>d.jsx(`div`,{className:`flex flex-wrap gap-xl`,children:[2,4,6].map(c=>d.jsx(a,{...n,dot:c},c))})},g={render:()=>d.jsx(`div`,{className:`flex flex-wrap gap-xl`,children:o.slice(0,4).map(n=>d.jsx(a,{src:n.src,alt:n.label,variant:`print`,className:`size-32`},n.label))})},_={render:n=>d.jsx(`div`,{"data-tone":`cyan`,children:d.jsx(a,{...n})})},v=[`Default`,`Shades`,`Dots`,`Print`,`Cyan`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div className="flex flex-wrap gap-xl">
      {([4, 3, 2] as const).map((shades) => (
        <Bitmap key={shades} {...args} {...photosA.profile} shades={shades} />
      ))}
    </div>
  ),
}`,...m.parameters?.docs?.source},description:{story:`Four, three and two shades.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div className="flex flex-wrap gap-xl">
      {([2, 4, 6] as const).map((dot) => (
        <Bitmap key={dot} {...args} dot={dot} />
      ))}
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:`Dots of 2, 4 and 6px. The system uses 2px, larger dots are for pictures that only set a mood.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-wrap gap-xl">
      {prints.slice(0, 4).map((p) => (
        <Bitmap key={p.label} src={p.src} alt={p.label} variant="print" className="size-32" />
      ))}
    </div>
  ),
}`,...g.parameters?.docs?.source},description:{story:"`print`: one ink on a transparent background.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div data-tone="cyan">
      <Bitmap {...args} />
    </div>
  ),
}`,..._.parameters?.docs?.source},description:{story:`The same picture in the Cyan tone: the shades come from the tokens.`,..._.parameters?.docs?.description}}}})))()}y();export{_ as Cyan,p as Default,h as Dots,g as Print,m as Shades,v as __namedExportsOrder,f as default};