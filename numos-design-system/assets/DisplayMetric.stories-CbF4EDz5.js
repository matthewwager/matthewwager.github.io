import{j as e}from"./jsx-runtime-BYYWji4R.js";import{J as r}from"./brandLogo-CkPUivNd.js";import"./index-ClcD9ViR.js";import"./index-Brl4xq4Y.js";const s={width:"20rem"},U={title:"Components/DisplayMetric",component:r,argTypes:{color:{control:"select",options:["brand","green","magenta","yellow"]},value:{control:"text"},label:{control:"text"},animate:{control:"boolean"},size:{control:"inline-radio",options:["default","lg"]}},args:{value:"$24.2K",label:"Label",color:"green"}},l={render:a=>e.jsx("div",{style:s,children:e.jsx(r,{...a})})},o={args:{color:"brand",label:"Active users"},render:a=>e.jsx("div",{style:s,children:e.jsx(r,{...a})})},t={name:"With description",args:{value:"$24.2K",color:"magenta",label:"Overdue",description:"3 vendors past due"},render:a=>e.jsx("div",{style:s,children:e.jsx(r,{...a})})},i={args:{color:"magenta",value:"-$3.1K",label:"Refunds"},render:a=>e.jsx("div",{style:s,children:e.jsx(r,{...a})})},d={args:{color:"yellow",value:"12",label:"Open tickets"},render:a=>e.jsx("div",{style:s,children:e.jsx(r,{...a})})},c={name:"Animated (counts up/down from 0 on mount)",args:{animate:!0},render:a=>e.jsx("div",{style:s,children:e.jsx(r,{...a})})},p={name:"Animated, counting down (negative value)",args:{animate:!0,value:"-$3.1K",label:"Refunds",color:"magenta"},render:a=>e.jsx("div",{style:s,children:e.jsx(r,{...a})})},u={name:"All 4 colors",render:()=>e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"var(--space-4)"},children:[e.jsx("div",{style:s,children:e.jsx(r,{value:"$24.2K",label:"Revenue",color:"green"})}),e.jsx("div",{style:s,children:e.jsx(r,{value:"1,204",label:"Active users",color:"brand"})}),e.jsx("div",{style:s,children:e.jsx(r,{value:"-$3.1K",label:"Refunds",color:"magenta"})}),e.jsx("div",{style:s,children:e.jsx(r,{value:"12",label:"Open tickets",color:"yellow"})})]})},v={name:"Laid out in a responsive grid",render:()=>e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"var(--space-4)"},children:[e.jsx("div",{style:{flex:"1 1 14rem"},children:e.jsx(r,{value:"$24.2K",label:"Revenue",color:"green"})}),e.jsx("div",{style:{flex:"1 1 14rem"},children:e.jsx(r,{value:"1,204",label:"Active users",color:"brand"})}),e.jsx("div",{style:{flex:"1 1 14rem"},children:e.jsx(r,{value:"-$3.1K",label:"Refunds",color:"magenta"})})]})},n={args:{size:"lg",value:"87%",color:"brand",label:"Manual reconciliations eliminated"},render:a=>e.jsx("div",{style:{width:"26rem"},children:e.jsx(r,{...a})})};var m,g,y;l.parameters={...l.parameters,docs:{...(m=l.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: args => <div style={PREVIEW_STYLE}>
      <DisplayMetric {...args} />
    </div>
}`,...(y=(g=l.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var x,b,E;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    color: "brand",
    label: "Active users"
  },
  render: args => <div style={PREVIEW_STYLE}>
      <DisplayMetric {...args} />
    </div>
}`,...(E=(b=o.parameters)==null?void 0:b.docs)==null?void 0:E.source}}};var j,f,h;t.parameters={...t.parameters,docs:{...(j=t.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: "With description",
  args: {
    value: "$24.2K",
    color: "magenta",
    label: "Overdue",
    description: "3 vendors past due"
  },
  render: args => <div style={PREVIEW_STYLE}>
      <DisplayMetric {...args} />
    </div>
}`,...(h=(f=t.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var R,S,M;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    color: "magenta",
    value: "-$3.1K",
    label: "Refunds"
  },
  render: args => <div style={PREVIEW_STYLE}>
      <DisplayMetric {...args} />
    </div>
}`,...(M=(S=i.parameters)==null?void 0:S.docs)==null?void 0:M.source}}};var D,A,W;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    color: "yellow",
    value: "12",
    label: "Open tickets"
  },
  render: args => <div style={PREVIEW_STYLE}>
      <DisplayMetric {...args} />
    </div>
}`,...(W=(A=d.parameters)==null?void 0:A.docs)==null?void 0:W.source}}};var w,_,L;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: "Animated (counts up/down from 0 on mount)",
  args: {
    animate: true
  },
  render: args => <div style={PREVIEW_STYLE}>
      <DisplayMetric {...args} />
    </div>
}`,...(L=(_=c.parameters)==null?void 0:_.docs)==null?void 0:L.source}}};var I,K,Y;p.parameters={...p.parameters,docs:{...(I=p.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: "Animated, counting down (negative value)",
  args: {
    animate: true,
    value: "-$3.1K",
    label: "Refunds",
    color: "magenta"
  },
  render: args => <div style={PREVIEW_STYLE}>
      <DisplayMetric {...args} />
    </div>
}`,...(Y=(K=p.parameters)==null?void 0:K.docs)==null?void 0:Y.source}}};var $,T,P;u.parameters={...u.parameters,docs:{...($=u.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: "All 4 colors",
  render: () => <div style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "var(--space-4)"
  }}>
      <div style={PREVIEW_STYLE}>
        <DisplayMetric value="$24.2K" label="Revenue" color="green" />
      </div>
      <div style={PREVIEW_STYLE}>
        <DisplayMetric value="1,204" label="Active users" color="brand" />
      </div>
      <div style={PREVIEW_STYLE}>
        <DisplayMetric value="-$3.1K" label="Refunds" color="magenta" />
      </div>
      <div style={PREVIEW_STYLE}>
        <DisplayMetric value="12" label="Open tickets" color="yellow" />
      </div>
    </div>
}`,...(P=(T=u.parameters)==null?void 0:T.docs)==null?void 0:P.source}}};var V,O,k;v.parameters={...v.parameters,docs:{...(V=v.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: "Laid out in a responsive grid",
  render: () => <div style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "var(--space-4)"
  }}>
      <div style={{
      flex: "1 1 14rem"
    }}>
        <DisplayMetric value="$24.2K" label="Revenue" color="green" />
      </div>
      <div style={{
      flex: "1 1 14rem"
    }}>
        <DisplayMetric value="1,204" label="Active users" color="brand" />
      </div>
      <div style={{
      flex: "1 1 14rem"
    }}>
        <DisplayMetric value="-$3.1K" label="Refunds" color="magenta" />
      </div>
    </div>
}`,...(k=(O=v.parameters)==null?void 0:O.docs)==null?void 0:k.source}}};var z,C,B,G,N;n.parameters={...n.parameters,docs:{...(z=n.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    size: "lg",
    value: "87%",
    color: "brand",
    label: "Manual reconciliations eliminated"
  },
  render: args => <div style={{
    width: "26rem"
  }}>
      <DisplayMetric {...args} />
    </div>
}`,...(B=(C=n.parameters)==null?void 0:C.docs)==null?void 0:B.source},description:{story:'`size="lg"`: a showcase figure — 4xl, as the marketing site\'s product pages have it.',...(N=(G=n.parameters)==null?void 0:G.docs)==null?void 0:N.description}}};const J=["Default","Brand","WithDescription","Magenta","Yellow","AnimatedCountUp","AnimatedNegative","AllColors","InAGrid","Large"],X=Object.freeze(Object.defineProperty({__proto__:null,AllColors:u,AnimatedCountUp:c,AnimatedNegative:p,Brand:o,Default:l,InAGrid:v,Large:n,Magenta:i,WithDescription:t,Yellow:d,__namedExportsOrder:J,default:U},Symbol.toStringTag,{value:"Module"}));export{u as A,o as B,l as D,v as I,i as M,t as W,d as Y,c as a,p as b,X as c};
