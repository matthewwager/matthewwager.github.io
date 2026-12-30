import{j as e}from"./jsx-runtime-BYYWji4R.js";import{C as a}from"./brandLogo-CkPUivNd.js";import"./index-ClcD9ViR.js";import"./index-Brl4xq4Y.js";const F={title:"Components/Calendar",component:a,parameters:{layout:"padded"}},n=new Date(2026,0,1),U={6:"negative",7:"negative",8:"negative",9:"negative",11:"negative",12:"notice",13:"notice",14:"notice",15:"notice",16:"positive",19:"positive",20:"positive"};function r(t){return U[t.getDate()]}const E={6:"Bank feed import overdue — 2 accounts haven't synced since the 4th.",7:"Bank feed import overdue — 2 accounts haven't synced since the 4th.",8:"Bank feed import overdue — 2 accounts haven't synced since the 4th.",9:"Bank feed import overdue — 2 accounts haven't synced since the 4th.",11:"Payroll journal entry needs review before it can post.",12:"Reconciliation in progress — 3 of 5 accounts matched.",13:"Reconciliation in progress — 3 of 5 accounts matched.",14:"Reconciliation in progress — 3 of 5 accounts matched.",15:"Reconciliation in progress — 3 of 5 accounts matched.",16:"Books closed for this period.",19:"Books closed for this period.",20:"Books closed for this period."};function R(t){return E[t.getDate()]}const o={render:()=>e.jsx("div",{style:{width:"20rem"},children:e.jsx(a,{month:n})})},i={name:"With date statuses",render:()=>e.jsx("div",{style:{width:"20rem"},children:e.jsx(a,{month:n,getDateStatus:r})})},h={5:8e3,6:9400,9:91100,12:14e3,13:16200,14:15300,16:17400,20:35300,21:39300,26:23300,27:22900,30:25e4},V=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",maximumFractionDigits:1}),s={name:"With day values",render:()=>e.jsx("div",{style:{width:"36rem"},children:e.jsx(a,{month:n,getDateStatus:t=>h[t.getDate()]?t.getDate()<10?"positive":t.getDate()<20?"notice":"negative":void 0,getDateValue:t=>h[t.getDate()]?V.format(h[t.getDate()]):null})})},d={name:"Flexes with its container",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-6)"},children:[e.jsx("div",{style:{width:"48rem"},children:e.jsx(a,{month:n,getDateStatus:r})}),e.jsx("div",{style:{width:"26rem"},children:e.jsx(a,{month:n,getDateStatus:r})}),e.jsx("div",{style:{width:"16rem"},children:e.jsx(a,{month:n,getDateStatus:r})})]})},c={name:"Clickable — with date details",render:()=>e.jsx("div",{style:{width:"20rem",minHeight:"18rem"},children:e.jsx(a,{month:n,getDateStatus:r,getDateDetails:R})})};function P(t){const u=new Date;return t.getFullYear()===u.getFullYear()&&t.getMonth()===u.getMonth()&&t.getDate()===u.getDate()?"notice":void 0}const m={name:"Highlights today",render:()=>e.jsx("div",{style:{width:"20rem"},children:e.jsx(a,{getDateStatus:P})})},l={name:"weekStartsOn={1}",render:()=>e.jsx("div",{style:{width:"20rem"},children:e.jsx(a,{month:n,getDateStatus:r,weekStartsOn:1})})};var g,D,p;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => <div style={{
    width: "20rem"
  }}>
      <Calendar month={MONTH} />
    </div>
}`,...(p=(D=o.parameters)==null?void 0:D.docs)==null?void 0:p.source}}};var v,y,S;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: "With date statuses",
  render: () => <div style={{
    width: "20rem"
  }}>
      <Calendar month={MONTH} getDateStatus={getDemoStatus} />
    </div>
}`,...(S=(y=i.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var w,x,f,j,T;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: "With day values",
  render: () => <div style={{
    width: "36rem"
  }}>
      <Calendar month={MONTH} getDateStatus={date => DUE_BY_DAY[date.getDate()] ? date.getDate() < 10 ? "positive" : date.getDate() < 20 ? "notice" : "negative" : undefined} getDateValue={date => DUE_BY_DAY[date.getDate()] ? COMPACT_USD.format(DUE_BY_DAY[date.getDate()]!) : null} />
    </div>
}`,...(f=(x=s.parameters)==null?void 0:x.docs)==null?void 0:f.source},description:{story:"`getDateValue`: a short value under each day's number — here what's due, abbreviated (\"$91.1K\"), in the day's own status color.",...(T=(j=s.parameters)==null?void 0:j.docs)==null?void 0:T.description}}};var C,_,O;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: "Flexes with its container",
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "var(--space-6)"
  }}>
      <div style={{
      width: "48rem"
    }}>
        <Calendar month={MONTH} getDateStatus={getDemoStatus} />
      </div>
      <div style={{
      width: "26rem"
    }}>
        <Calendar month={MONTH} getDateStatus={getDemoStatus} />
      </div>
      <div style={{
      width: "16rem"
    }}>
        <Calendar month={MONTH} getDateStatus={getDemoStatus} />
      </div>
    </div>
}`,...(O=(_=d.parameters)==null?void 0:_.docs)==null?void 0:O.source}}};var M,k,Y;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: "Clickable — with date details",
  render: () => <div style={{
    width: "20rem",
    minHeight: "18rem"
  }}>
      <Calendar month={MONTH} getDateStatus={getDemoStatus} getDateDetails={getDemoDetails} />
    </div>
}`,...(Y=(k=c.parameters)==null?void 0:k.docs)==null?void 0:Y.source}}};var B,H,W;m.parameters={...m.parameters,docs:{...(B=m.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: "Highlights today",
  render: () => <div style={{
    width: "20rem"
  }}>
      <Calendar getDateStatus={getTodayStatus} />
    </div>
}`,...(W=(H=m.parameters)==null?void 0:H.docs)==null?void 0:W.source}}};var b,A,N;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: "weekStartsOn={1}",
  render: () => <div style={{
    width: "20rem"
  }}>
      <Calendar month={MONTH} getDateStatus={getDemoStatus} weekStartsOn={1} />
    </div>
}`,...(N=(A=l.parameters)==null?void 0:A.docs)==null?void 0:N.source}}};const I=["Default","WithStatuses","WithValues","Fluid","WithDetails","Today","WeekStartsMonday"],G=Object.freeze(Object.defineProperty({__proto__:null,Default:o,Fluid:d,Today:m,WeekStartsMonday:l,WithDetails:c,WithStatuses:i,WithValues:s,__namedExportsOrder:I,default:F},Symbol.toStringTag,{value:"Module"}));export{G as C,o as D,d as F,m as T,l as W,c as a,i as b,s as c};
