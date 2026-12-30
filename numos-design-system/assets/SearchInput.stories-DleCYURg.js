import{j as e}from"./jsx-runtime-BYYWji4R.js";import{r as H}from"./index-ClcD9ViR.js";import{aC as r,m as K}from"./brandLogo-CkPUivNd.js";import"./index-Brl4xq4Y.js";import{p as S}from"./avatar-example-person-CCikUrDD.js";import q from"./apple-ClKgFGh2.js";import Q from"./banana-V6DKv7TY.js";import X from"./cherry-DBSC7OKt.js";import ee from"./grape-fsmgPOZP.js";import re from"./carrot-CasE05fa.js";const a=[{value:"apple",label:"Apple",leadingIcon:e.jsx(q,{size:16})},{value:"banana",label:"Banana",leadingIcon:e.jsx(Q,{size:16})},{value:"cherry",label:"Cherry",leadingIcon:e.jsx(X,{size:16})},{value:"grape",label:"Grape",leadingIcon:e.jsx(ee,{size:16})},{value:"grapefruit",label:"Grapefruit"},{value:"carrot",label:"Carrot (not a fruit)",leadingIcon:e.jsx(re,{size:16}),disabled:!0}],ae={title:"Components/SearchInput",component:r,argTypes:{status:{control:"select",options:["default","error","success"]},size:{control:"select",options:["sm","md","lg"]},label:{control:"text"},placeholder:{control:"text"},helpText:{control:"text"},disabled:{control:"boolean"}},args:{label:"Fruit",placeholder:"Search fruit",status:"default",size:"lg",disabled:!1,options:a}},t={width:"20rem",minHeight:"22rem"},o={render:n=>e.jsx("div",{style:t,children:e.jsx(r,{...n})})},g=[{value:"nora",label:"Nora Whitfield",description:"Chief Executive Officer",leadingAvatar:{name:"Nora Whitfield",color:"neutral"}},{value:"alex",label:"Alex Rivera",description:"Engineering Manager",leadingAvatar:{name:"Alex Rivera",src:S}},{value:"marcus",label:"Marcus Lamont",description:"Controller",leadingAvatar:{name:"Marcus Lamont",color:"notice"}},{value:"nadine",label:"Nadine Musgrove",description:"AP Specialist",leadingAvatar:{name:"Nadine Musgrove",color:"negative"}}],te=[{value:"portrait",label:"Portrait.png",description:"1.2 MB",leadingImage:S},{value:"logo",label:"Logo.svg",description:"4 KB",leadingImage:S}],s={name:"With avatars and images",render:()=>e.jsxs("div",{style:{...t,display:"flex",flexDirection:"column",gap:"1.5rem"},children:[e.jsx(r,{size:"md",label:"Person",placeholder:"Find someone",options:g}),e.jsx(r,{size:"lg",label:"Person (lg)",placeholder:"Find someone",options:g}),e.jsx(r,{size:"md",label:"File",placeholder:"Find a file",options:te})]})},l={render:()=>e.jsxs("div",{style:{...t,display:"flex",flexDirection:"column",gap:"1.5rem"},children:[e.jsx(r,{size:"sm",label:"Size sm",placeholder:"Search fruit",options:a}),e.jsx(r,{size:"md",label:"Size md",placeholder:"Search fruit",options:a}),e.jsx(r,{size:"lg",label:"Size lg",placeholder:"Search fruit",options:a})]})},i={render:()=>e.jsxs("div",{style:{...t,display:"flex",flexDirection:"column",gap:"1.5rem"},children:[e.jsx(r,{label:"Fruit",defaultValue:"Zucchini",status:"error",helpText:"No fruit named that",options:a}),e.jsx(r,{label:"Fruit",defaultValue:"Apple",status:"success",helpText:"Looks good",options:a})]})},c={render:()=>e.jsx("div",{style:t,children:e.jsx(r,{label:"Fruit",defaultValue:"Apple",disabled:!0,options:a})})},d={name:"With prefix and suffix",render:()=>e.jsx("div",{style:t,children:e.jsx(r,{label:"Amount",placeholder:"0.00",prefix:"$",suffix:"USD"})})},p={name:"Without options (plain search box)",render:()=>e.jsx("div",{style:t,children:e.jsx(r,{label:"Search",placeholder:"Search anything"})})};function ne(){const[n,h]=H.useState(null);return e.jsxs("div",{style:{...t,display:"flex",flexDirection:"column",gap:"0.75rem"},children:[e.jsx(r,{label:"Fruit",placeholder:"Search fruit",options:a,onSelect:f=>h(f.value)}),e.jsx("p",{style:{margin:0,font:"var(--type-paragraph-s-regular)",color:"var(--content-subtle)"},children:n?`Selected: ${n}`:"Nothing selected yet"})]})}const u={name:"onSelect",render:()=>e.jsx(ne,{})};function se(){const[n,h]=H.useState(null);function f(x){x.preventDefault();const J=new FormData(x.currentTarget);h(JSON.stringify(Object.fromEntries(J),null,2))}return e.jsxs("form",{onSubmit:f,style:{...t,display:"flex",flexDirection:"column",gap:"1.5rem"},children:[e.jsx(r,{name:"fruit",label:"Fruit",placeholder:"Search fruit",options:a}),e.jsx(K,{type:"submit",children:"Submit"}),n&&e.jsx("pre",{style:{padding:"1rem",background:"var(--background-element)",borderRadius:"var(--radius-md)",fontSize:"0.75rem"},children:n})]})}const m={name:"Inside a <form>",render:()=>e.jsx(se,{})};var b,I,v;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: args => <div style={PREVIEW_STYLE}>
      <SearchInput {...args} />
    </div>
}`,...(v=(I=o.parameters)==null?void 0:I.docs)==null?void 0:v.source}}};var E,y,j,O,P;s.parameters={...s.parameters,docs:{...(E=s.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: "With avatars and images",
  render: () => <div style={{
    ...PREVIEW_STYLE,
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem"
  }}>
      <SearchInput size="md" label="Person" placeholder="Find someone" options={PEOPLE_OPTIONS} />
      <SearchInput size="lg" label="Person (lg)" placeholder="Find someone" options={PEOPLE_OPTIONS} />
      <SearchInput size="md" label="File" placeholder="Find a file" options={IMAGE_OPTIONS} />
    </div>
}`,...(j=(y=s.parameters)==null?void 0:y.docs)==null?void 0:j.source},description:{story:"Options can start with an icon, an avatar (`leadingAvatar`: a photo, or an initial on a color) or an image (`leadingImage`), and carry a second line (`description`). An avatar or image sits a step further from the text than an icon, sized to the field: 24px, or 32px at `lg`.",...(P=(O=s.parameters)==null?void 0:O.docs)==null?void 0:P.description}}};var T,z,F;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <div style={{
    ...PREVIEW_STYLE,
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem"
  }}>
      <SearchInput size="sm" label="Size sm" placeholder="Search fruit" options={FRUIT_OPTIONS} />
      <SearchInput size="md" label="Size md" placeholder="Search fruit" options={FRUIT_OPTIONS} />
      <SearchInput size="lg" label="Size lg" placeholder="Search fruit" options={FRUIT_OPTIONS} />
    </div>
}`,...(F=(z=l.parameters)==null?void 0:z.docs)==null?void 0:F.source}}};var _,A,N;i.parameters={...i.parameters,docs:{...(_=i.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: () => <div style={{
    ...PREVIEW_STYLE,
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem"
  }}>
      <SearchInput label="Fruit" defaultValue="Zucchini" status="error" helpText="No fruit named that" options={FRUIT_OPTIONS} />
      <SearchInput label="Fruit" defaultValue="Apple" status="success" helpText="Looks good" options={FRUIT_OPTIONS} />
    </div>
}`,...(N=(A=i.parameters)==null?void 0:A.docs)==null?void 0:N.source}}};var W,R,D;c.parameters={...c.parameters,docs:{...(W=c.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => <div style={PREVIEW_STYLE}>
      <SearchInput label="Fruit" defaultValue="Apple" disabled options={FRUIT_OPTIONS} />
    </div>
}`,...(D=(R=c.parameters)==null?void 0:R.docs)==null?void 0:D.source}}};var L,V,M;d.parameters={...d.parameters,docs:{...(L=d.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: "With prefix and suffix",
  render: () => <div style={PREVIEW_STYLE}>
      <SearchInput label="Amount" placeholder="0.00" prefix="$" suffix="USD" />
    </div>
}`,...(M=(V=d.parameters)==null?void 0:V.docs)==null?void 0:M.source}}};var U,C,Y;p.parameters={...p.parameters,docs:{...(U=p.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: "Without options (plain search box)",
  render: () => <div style={PREVIEW_STYLE}>
      <SearchInput label="Search" placeholder="Search anything" />
    </div>
}`,...(Y=(C=p.parameters)==null?void 0:C.docs)==null?void 0:Y.source}}};var w,B,G;u.parameters={...u.parameters,docs:{...(w=u.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: "onSelect",
  render: () => <SelectionExample />
}`,...(G=(B=u.parameters)==null?void 0:B.docs)==null?void 0:G.source}}};var k,$,Z;m.parameters={...m.parameters,docs:{...(k=m.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: "Inside a <form>",
  render: () => <InFormExample />
}`,...(Z=($=m.parameters)==null?void 0:$.docs)==null?void 0:Z.source}}};const oe=["Default","WithAvatarsAndImages","Sizes","Status","Disabled","WithPrefixAndSuffix","NoDropdown","OnSelect","InForm"],xe=Object.freeze(Object.defineProperty({__proto__:null,Default:o,Disabled:c,InForm:m,NoDropdown:p,OnSelect:u,Sizes:l,Status:i,WithAvatarsAndImages:s,WithPrefixAndSuffix:d,__namedExportsOrder:oe,default:ae},Symbol.toStringTag,{value:"Module"}));export{o as D,m as I,p as N,u as O,xe as S,s as W,c as a,l as b,i as c,d};
