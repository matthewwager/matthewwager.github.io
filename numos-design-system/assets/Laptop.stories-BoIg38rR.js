import{j as e}from"./jsx-runtime-BYYWji4R.js";import{r as w}from"./index-ClcD9ViR.js";import{a9 as a,m as L}from"./brandLogo-CkPUivNd.js";import"./index-Brl4xq4Y.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./x-8M16RbwM.js";import"./createLucideIcon-CB-0TapI.js";import"./Icon-BeLLTQTu.js";import"./chevron-down-BvO_IJ5v.js";import"./check-CNzaN5mj.js";import"./triangle-alert-DP5nfbtP.js";import"./info-M8l_MGNq.js";import"./circle-alert-DCWEdet2.js";import"./circle-check-BUQxGn7l.js";import"./arrow-left-B4dQWpr9.js";import"./chevron-up-XKEvZH9m.js";import"./chevron-right-DjmJ9Qh9.js";import"./sparkles-BGkPd9R1.js";import"./file-text-CVBO4J0q.js";import"./circle-plus-BIyj2I_j.js";import"./mic-Cs5li76X.js";import"./arrow-up-B8mFgxMJ.js";import"./panel-left-close-B9h_ChMe.js";import"./panel-left-open-BVQr6B3g.js";import"./log-out-K7g2kBzm.js";import"./arrow-down-SIcAbZDb.js";import"./search-Cpengdub.js";import"./funnel-DlR6VGzI.js";import"./chevron-left-C9vICWy7.js";import"./bell-dJEDpyJq.js";import"./minus-Bc6RCqTY.js";import"./lock-CFXbVHCG.js";import"./pencil-b3GEJP5P.js";import"./grip-horizontal-uiY_vnuU.js";import"./plus-CFQ8fSZr.js";import"./upload-CA1JUWqD.js";import"./file-WFOUBp-_.js";import"./trash-2-CtCsxZDL.js";import"./file-x-BZjeeFtU.js";import"./play-CfSXC4xN.js";import"./pause-Du-skLIo.js";import"./chartShapes-DrAbwZkd.js";import"./calendar-DQNx9KZJ.js";import"./undo-2-Dp11aCP9.js";import"./redo-2-C37NZhGB.js";import"./bold-Bwuh95HY.js";import"./italic-frOKtf2Y.js";import"./underline-CE2YM-oQ.js";import"./face-slightly-smiling-D4d6KlNC.js";import"./list-DQczBewf.js";import"./list-ordered-BXAVJb6E.js";import"./quote-aKKpUaQf.js";import"./strikethrough-DjihMOH_.js";import"./remove-formatting-BxX6qIMI.js";import"./settings-5LyT_Gvo.js";import"./users-D7iLkdj0.js";import"./radio-tower-Dv7pE3Ef.js";import"./telescope-B4FvPujs.js";import"./flask-conical-DehMN14T.js";import"./calendar-check-DTO-B1Qq.js";import"./scale-BU7aA_t8.js";import"./calculator-DkYseuOi.js";import"./banknote-arrow-up-C57S1h_Z.js";import"./inbox-CZnJlf16.js";import"./circle-x-CN48avIp.js";import"./square-centerline-dashed-horizontal-DoWox9pG.js";import"./ellipsis-vertical-Bt6GK3lC.js";import"./locate-fixed-BCah1ig-.js";function s(){return e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"22% 1fr",height:"100%",background:"var(--background-default)"},children:[e.jsx("div",{style:{background:"var(--background-brand-base)"}}),e.jsxs("div",{style:{padding:"6%",display:"grid",gap:"6%",alignContent:"start"},children:[e.jsx("div",{style:{height:"1.2em",width:"45%",borderRadius:4,background:"var(--content-emphasis)",opacity:.8}}),Array.from({length:6},(t,r)=>e.jsx("div",{style:{height:"0.7em",width:`${[90,70,84,60,78,66][r]}%`,borderRadius:4,background:r===2?"var(--background-positive-base)":"var(--border-subtle)"}},r))]})]})}const qe={title:"Components/Laptop",component:a,parameters:{layout:"centered"},argTypes:{elevation:{control:{type:"range",min:-10,max:60,step:1}},turn:{control:{type:"range",min:-60,max:60,step:1}},lidAngle:{control:{type:"range",min:0,max:135,step:1}},perspective:{control:{type:"range",min:1,max:8,step:.25}},children:{control:!1}},args:{elevation:16,turn:24,lidAngle:104,perspective:3}},n={render:t=>e.jsx("div",{style:{width:"26rem",padding:"2rem 3rem"},children:e.jsx(a,{...t,children:e.jsx(s,{})})})},k=[{name:"Head-on",elevation:8,turn:0},{name:"Facing left",elevation:16,turn:24},{name:"Facing right",elevation:16,turn:-24},{name:"From above",elevation:38,turn:14},{name:"Low and wide",elevation:4,turn:40},{name:"Side",elevation:12,turn:58}],o={render:t=>e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 15rem)",gap:"4rem 5rem",padding:"2rem 3rem"},children:k.map(r=>e.jsxs("figure",{style:{margin:0},children:[e.jsx(a,{...t,elevation:r.elevation,turn:r.turn,children:e.jsx(s,{})}),e.jsxs("figcaption",{style:{marginTop:"0.5rem",textAlign:"center",font:"var(--type-paragraph-s-regular)",color:"var(--content-base)"},children:[r.name," · ",r.elevation,"° / ",r.turn,"°"]})]},r.name))})},i={name:"Open and close",render:function(r){const[p,S]=w.useState(!1);return e.jsxs("div",{style:{width:"26rem",padding:"2rem 3rem",display:"grid",gap:"1rem",justifyItems:"center"},children:[e.jsx("style",{children:".laptop-story-hinge .ds-laptop__lid { transition: transform 1.2s cubic-bezier(0.3, 0, 0.2, 1); }"}),e.jsx(a,{...r,lidAngle:p?r.lidAngle??104:0,className:"laptop-story-hinge",children:e.jsx(s,{})}),e.jsx(L,{variant:"secondary",onClick:()=>S(!p),children:p?"Close":"Open"})]})}};var m,d,l,c,g;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: args => <div style={{
    width: "26rem",
    padding: "2rem 3rem"
  }}>
      <Laptop {...args}>
        <Shot />
      </Laptop>
    </div>
}`,...(l=(d=n.parameters)==null?void 0:d.docs)==null?void 0:l.source},description:{story:"Drag the angles in Controls.",...(g=(c=n.parameters)==null?void 0:c.docs)==null?void 0:g.description}}};var u,y,v,h,f;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "grid",
    gridTemplateColumns: "repeat(2, 15rem)",
    gap: "4rem 5rem",
    padding: "2rem 3rem"
  }}>
      {ANGLES.map(angle => <figure key={angle.name} style={{
      margin: 0
    }}>
          <Laptop {...args} elevation={angle.elevation} turn={angle.turn}>
            <Shot />
          </Laptop>
          <figcaption style={{
        marginTop: "0.5rem",
        textAlign: "center",
        font: "var(--type-paragraph-s-regular)",
        color: "var(--content-base)"
      }}>
            {angle.name} · {angle.elevation}° / {angle.turn}°
          </figcaption>
        </figure>)}
    </div>
}`,...(v=(y=o.parameters)==null?void 0:y.docs)==null?void 0:v.source},description:{story:"A few viewing angles side by side.",...(f=(h=o.parameters)==null?void 0:h.docs)==null?void 0:f.description}}};var x,b,j,A,C;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: "Open and close",
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    return <div style={{
      width: "26rem",
      padding: "2rem 3rem",
      display: "grid",
      gap: "1rem",
      justifyItems: "center"
    }}>
        <style>{".laptop-story-hinge .ds-laptop__lid { transition: transform 1.2s cubic-bezier(0.3, 0, 0.2, 1); }"}</style>
        <Laptop {...args} lidAngle={open ? args.lidAngle ?? 104 : 0} className="laptop-story-hinge">
          <Shot />
        </Laptop>
        <Button variant="secondary" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Open"}
        </Button>
      </div>;
  }
}`,...(j=(b=i.parameters)==null?void 0:b.docs)==null?void 0:j.source},description:{story:"The lid swinging shut and open — the lid's transform eased, here, by a transition on it.",...(C=(A=i.parameters)==null?void 0:A.docs)==null?void 0:C.description}}};const Je=["Default","Angles","OpenAndClose"];export{o as Angles,n as Default,i as OpenAndClose,Je as __namedExportsOrder,qe as default};
