import{j as r}from"./jsx-runtime-BYYWji4R.js";import{f as Z}from"./brandLogo-CkPUivNd.js";import"./index-ClcD9ViR.js";import"./index-Brl4xq4Y.js";import{p as N}from"./avatar-example-person-CCikUrDD.js";const R="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3crect%20width='64'%20height='64'%20fill='%2313324F'%20/%3e%3cpath%20d='M32%2012%20L50%2022%20V42%20L32%2052%20L14%2042%20V22%20Z'%20fill='%2378E8C6'%20/%3e%3ccircle%20cx='32'%20cy='32'%20r='8'%20fill='%2313324F'%20/%3e%3c/svg%3e";function g({image:e,type:a,...F}){const G=e?a==="entity"?R:N:void 0;return r.jsx(Z,{...F,type:a,src:G})}const q={title:"Components/Avatar",component:g,argTypes:{size:{control:"select",options:["xs","sm","md","lg","xl"]},type:{control:"select",options:["person","entity"]},color:{control:"select",options:["info","positive","notice","negative","neutral","alt-negative"]},name:{control:"text"},initials:{control:"text"},tooltip:{description:"Shows `name` (or `initials`) in a tooltip on hover. On by default.",control:"boolean"},image:{name:"Image",description:"Storybook-only — fills `src` with an example asset (PNG for person, SVG logo for entity).",control:"boolean"}},args:{name:"Maya Chen",size:"md",type:"person",color:"info",tooltip:!0,image:!1}},o={},t={args:{type:"entity",name:"Acme Corp"}},s={args:{image:!0}},n={args:{type:"entity",name:"Acme Corp",image:!0}},i={name:"Broken image (falls back to initial)",render:e=>r.jsx(Z,{name:e.name,size:e.size,type:e.type,color:e.color,tooltip:e.tooltip,src:"/this-image-does-not-exist.jpg"})},c={args:{name:void 0,initials:"Z"}},l={name:"tooltip={false}",args:{tooltip:!1}},p={render:e=>r.jsx("div",{style:{display:"flex",alignItems:"center",gap:"var(--space-3)"},children:["xs","sm","md","lg","xl"].map(a=>r.jsx(g,{...e,size:a},a))})},m={render:e=>r.jsx("div",{style:{display:"flex",alignItems:"center",gap:"var(--space-3)"},children:["info","positive","notice","negative","neutral","alt-negative"].map(a=>r.jsx(g,{...e,color:a},a))})};var d,u,y;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(y=(u=o.parameters)==null?void 0:u.docs)==null?void 0:y.source}}};var v,f,x;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    type: "entity",
    name: "Acme Corp"
  }
}`,...(x=(f=t.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};var h,S,b;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    image: true
  }
}`,...(b=(S=s.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};var j,z,A;n.parameters={...n.parameters,docs:{...(j=n.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    type: "entity",
    name: "Acme Corp",
    image: true
  }
}`,...(A=(z=n.parameters)==null?void 0:z.docs)==null?void 0:A.source}}};var I,C,E;i.parameters={...i.parameters,docs:{...(I=i.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: "Broken image (falls back to initial)",
  render: args => <Avatar name={args.name} size={args.size} type={args.type} color={args.color} tooltip={args.tooltip} src="/this-image-does-not-exist.jpg" />
}`,...(E=(C=i.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};var k,w,B;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    name: undefined,
    initials: "Z"
  }
}`,...(B=(w=c.parameters)==null?void 0:w.docs)==null?void 0:B.source}}};var L,P,_;l.parameters={...l.parameters,docs:{...(L=l.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: "tooltip={false}",
  args: {
    tooltip: false
  }
}`,...(_=(P=l.parameters)==null?void 0:P.docs)==null?void 0:_.source}}};var T,W,D;p.parameters={...p.parameters,docs:{...(T=p.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    alignItems: "center",
    gap: "var(--space-3)"
  }}>
      {(["xs", "sm", "md", "lg", "xl"] as const).map(size => <AvatarPlayground key={size} {...args} size={size} />)}
    </div>
}`,...(D=(W=p.parameters)==null?void 0:W.docs)==null?void 0:D.source}}};var O,M,V;m.parameters={...m.parameters,docs:{...(O=m.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    alignItems: "center",
    gap: "var(--space-3)"
  }}>
      {(["info", "positive", "notice", "negative", "neutral", "alt-negative"] as const).map(color => <AvatarPlayground key={color} {...args} color={color} />)}
    </div>
}`,...(V=(M=m.parameters)==null?void 0:M.docs)==null?void 0:V.source}}};const H=["Default","Entity","WithImage","EntityWithLogo","BrokenImage","ExplicitInitials","TooltipDisabled","Sizes","Colors"],Y=Object.freeze(Object.defineProperty({__proto__:null,BrokenImage:i,Colors:m,Default:o,Entity:t,EntityWithLogo:n,ExplicitInitials:c,Sizes:p,TooltipDisabled:l,WithImage:s,__namedExportsOrder:H,default:q},Symbol.toStringTag,{value:"Module"}));export{Y as A,i as B,m as C,t as E,p as S,l as T,s as W,n as a,c as b};
