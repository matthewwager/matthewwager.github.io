import{j as e}from"./jsx-runtime-BYYWji4R.js";import{a2 as be,a3 as h,b as ke,d as Le,c as Re,m as w}from"./brandLogo-CkPUivNd.js";import"./index-ClcD9ViR.js";import"./index-Brl4xq4Y.js";import je from"./arrow-right-CSI71RkN.js";const ye=["brand","positive","notice","alt"],fe=["topLeft","topRight","bottomLeft","bottomRight"],Te=["barChart","pieChart","areaChart","histogram","windingArrows","earthAndMoon"],g=(d,b)=>e.jsxs(e.Fragment,{children:[e.jsx(w,{variant:"primary",size:"lg",children:d}),e.jsx(w,{variant:"link",trailingIcon:e.jsx(je,{size:16}),children:b})]}),Ee=[{align:"start",accent:"brand",shape:"barChart",label:e.jsx(h,{accent:"brand",children:"Analyze"}),title:"Every entity, side by side.",description:"Compare spend, revenue and margin across entities and periods — no exports, no pivot tables.",actions:g("Open Analyze","See a sample report")},{align:"end",accent:"positive",shape:"pieChart",label:e.jsx(h,{accent:"positive",children:"Collect"}),title:"Know who owes what.",description:"Every open invoice by customer and age, with the follow-ups already drafted for the ones slipping.",actions:g("Open Collect","How collections work")},{align:"start",accent:"notice",shape:"windingArrows",label:e.jsx(h,{accent:"notice",children:"Forecast"}),title:"See cash before it moves.",description:"Scheduled payments, expected receipts and what's still unscheduled, rolled into the weeks ahead.",actions:g("Open Forecast","See the forecast model")},{align:"end",accent:"alt",shape:"earthAndMoon",label:e.jsx(h,{accent:"alt",children:"Close"}),title:"Find the outliers first.",description:"Variance across every account, at a glance — the few that need a look stand out before review does.",actions:g("Open Close","How variance review works")}];function Fe({corners:d,topLeftColor:b,topRightColor:we,bottomLeftColor:Ce,bottomRightColor:Ae,background:m,carousel:ve,...y}){const Se={topLeft:b,topRight:we,bottomLeft:Ce,bottomRight:Ae},xe=Object.fromEntries(d.map(f=>[f,Se[f]]));return e.jsx(be,{...y,glow:xe,shape:m==="shape"?y.shape:void 0,particles:m==="particles",graphic:m==="app icon grid"?e.jsx(Le,{}):m==="app icon cubes"?e.jsx(Re,{}):void 0,icon:e.jsx(ke,{app:"pay",size:"lg"}),label:e.jsx(h,{accent:y.accent,children:"Accounts Payable"}),title:e.jsxs(e.Fragment,{children:["Bills paid on time.",e.jsx("br",{}),"Books that reconcile themselves."]}),description:"Numos Pay reads every invoice as it lands, routes it for approval, schedules payment by its due date, and matches it in NetSuite — so nothing slips past due, and nothing waits for month-end.",actions:g("Set up Pay","Explore the demo"),slides:ve?Ee:void 0,"aria-label":"Numos, app by app"})}const u=d=>({control:"inline-radio",options:ye,name:`${d} color`,table:{category:"Glow"}}),ze={title:"Components/Hero",component:be,parameters:{layout:"padded",noThemeSplit:!0},render:Fe,argTypes:{align:{control:"inline-radio",options:["center","start","end"],description:"Where the text sits: centered, or in the start / end half.",table:{category:"Layout"}},size:{control:"inline-radio",options:["default","display"],description:"`display` for a page's lead hero: a 5xl headline whatever the alignment, taller.",table:{category:"Layout"}},corners:{control:"check",options:fe,description:"The corners with a glow.",table:{category:"Glow"}},topLeftColor:u("topLeft"),topRightColor:u("topRight"),bottomLeftColor:u("bottomLeft"),bottomRightColor:u("bottomRight"),background:{control:"select",options:["none","particles","shape","app icon grid","app icon cubes"],description:"Behind the content: the particle motif drifting (`particles`), particles formed into a chart shape (`shape`), or a `graphic`.",table:{category:"Background"}},shape:{control:"select",options:Te,if:{arg:"background",eq:"shape"},table:{category:"Background"}},accent:{control:"inline-radio",options:ye,description:"The shape's color, the label's, and a carousel's active dot.",table:{category:"Background"}},carousel:{control:"boolean",description:"`slides`: four pitches in turn, each with its own alignment, accent and shape.",table:{category:"Layout"}},titleAs:{control:"inline-radio",options:["h1","h2"],table:{category:"Layout"}},theme:{control:"inline-radio",options:["dark","inherit"],table:{category:"Layout"}}},args:{align:"center",size:"default",corners:["topRight"],topLeftColor:"notice",topRightColor:"brand",bottomLeftColor:"positive",bottomRightColor:"alt",background:"none",shape:"barChart",accent:"brand",carousel:!1,titleAs:"h1",theme:"dark"}},t={},o={name:"Two glows",args:{corners:["topRight","bottomLeft"]}},r={name:"Four corners",args:{corners:fe}},a={name:"With particles",args:{background:"particles"}},s={name:"Aligned, with a shape",args:{align:"start",background:"shape",shape:"barChart",accent:"positive",corners:[]}},n={name:"Aligned to the end",args:{align:"end",background:"shape",shape:"pieChart",accent:"alt",corners:[]}},i={args:{size:"display",carousel:!0,corners:["topRight","bottomLeft"]}},c={name:"App icon grid",args:{background:"app icon grid",corners:[]}},p={name:"App icon cubes",args:{background:"app icon cubes"}},l={args:{carousel:!0,corners:[]}};var C,A,v,S,x;t.parameters={...t.parameters,docs:{...(C=t.parameters)==null?void 0:C.docs,source:{originalSource:"{}",...(v=(A=t.parameters)==null?void 0:A.docs)==null?void 0:v.source},description:{story:"As in Figma: a dark panel, centered, a dithered glow from the top right.",...(x=(S=t.parameters)==null?void 0:S.docs)==null?void 0:x.description}}};var k,L,R,j,T;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: "Two glows",
  args: {
    corners: ["topRight", "bottomLeft"]
  }
}`,...(R=(L=o.parameters)==null?void 0:L.docs)==null?void 0:R.source},description:{story:'Two glows: brand blue from the top right, green from the bottom left (`glow="both"`).',...(T=(j=o.parameters)==null?void 0:j.docs)==null?void 0:T.description}}};var E,F,z,I,O;r.parameters={...r.parameters,docs:{...(E=r.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: "Four corners",
  args: {
    corners: CORNERS
  }
}`,...(z=(F=r.parameters)==null?void 0:F.docs)==null?void 0:z.source},description:{story:"A glow in every corner, each its own accent.",...(O=(I=r.parameters)==null?void 0:I.docs)==null?void 0:O.description}}};var H,G,W,B,P;a.parameters={...a.parameters,docs:{...(H=a.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: "With particles",
  args: {
    background: "particles"
  }
}`,...(W=(G=a.parameters)==null?void 0:G.docs)==null?void 0:W.source},description:{story:"The brand's particle motif behind it — gathering into a spiral, a wave, a galaxy — faded where the text is.",...(P=(B=a.parameters)==null?void 0:B.docs)==null?void 0:P.description}}};var N,_,D,M,q;s.parameters={...s.parameters,docs:{...(N=s.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: "Aligned, with a shape",
  args: {
    align: "start",
    background: "shape",
    shape: "barChart",
    accent: "positive",
    corners: []
  }
}`,...(D=(_=s.parameters)==null?void 0:_.docs)==null?void 0:D.source},description:{story:"The text in the start half; across from it, particles formed into a chart shape in the accent.",...(q=(M=s.parameters)==null?void 0:M.docs)==null?void 0:q.description}}};var K,V,$,J,Q;n.parameters={...n.parameters,docs:{...(K=n.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: "Aligned to the end",
  args: {
    align: "end",
    background: "shape",
    shape: "pieChart",
    accent: "alt",
    corners: []
  }
}`,...($=(V=n.parameters)==null?void 0:V.docs)==null?void 0:$.source},description:{story:"To the end: the text right-aligned, the link before the button so the button's at the edge.",...(Q=(J=n.parameters)==null?void 0:J.docs)==null?void 0:Q.description}}};var U,X,Y,Z,ee;i.parameters={...i.parameters,docs:{...(U=i.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    size: "display",
    carousel: true,
    corners: ["topRight", "bottomLeft"]
  }
}`,...(Y=(X=i.parameters)==null?void 0:X.docs)==null?void 0:Y.source},description:{story:'`size="display"`: a page\'s lead hero, as the marketing home page has it — a 5xl headline, here carouselling through the pitches.',...(ee=(Z=i.parameters)==null?void 0:Z.docs)==null?void 0:ee.description}}};var te,oe,re,ae,se;c.parameters={...c.parameters,docs:{...(te=c.parameters)==null?void 0:te.docs,source:{originalSource:`{
  name: "App icon grid",
  args: {
    background: "app icon grid",
    corners: []
  }
}`,...(re=(oe=c.parameters)==null?void 0:oe.docs)==null?void 0:re.source},description:{story:"`graphic`: every app's icon, tiles turning over — and on hover (`<AppIconFlipGrid>`).",...(se=(ae=c.parameters)==null?void 0:ae.docs)==null?void 0:se.description}}};var ne,ie,ce,pe,le;p.parameters={...p.parameters,docs:{...(ne=p.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  name: "App icon cubes",
  args: {
    background: "app icon cubes"
  }
}`,...(ce=(ie=p.parameters)==null?void 0:ie.docs)==null?void 0:ce.source},description:{story:"`graphic`: cubes of app icons, tumbling (`<AppIconCubes>`).",...(le=(pe=p.parameters)==null?void 0:pe.docs)==null?void 0:le.description}}};var de,he,ge,me,ue;l.parameters={...l.parameters,docs:{...(de=l.parameters)==null?void 0:de.docs,source:{originalSource:`{
  args: {
    carousel: true,
    corners: []
  }
}`,...(ge=(he=l.parameters)==null?void 0:he.docs)==null?void 0:ge.source},description:{story:"`slides`: four pitches in turn, sides alternating — the particles scatter and form each slide's shape in its accent, then its words fade in.",...(ue=(me=l.parameters)==null?void 0:me.docs)==null?void 0:ue.description}}};const Ie=["Default","TwoGlows","FourCorners","WithParticles","AlignedWithShape","AlignedEnd","Display","AppIconGrid","AppIconCubesStory","Carousel"],Pe=Object.freeze(Object.defineProperty({__proto__:null,AlignedEnd:n,AlignedWithShape:s,AppIconCubesStory:p,AppIconGrid:c,Carousel:l,Default:t,Display:i,FourCorners:r,TwoGlows:o,WithParticles:a,__namedExportsOrder:Ie,default:ze},Symbol.toStringTag,{value:"Module"}));export{n as A,l as C,r as F,Pe as H,o as T,a as W,s as a,p as b,c};
