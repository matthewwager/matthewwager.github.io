import{j as n}from"./jsx-runtime-BYYWji4R.js";import{p as D}from"./avatar-example-person-CCikUrDD.js";import{M as o,Q as r,m as t,N as s,O as e,P as U,aQ as H,w as Y,aI as k}from"./brandLogo-CkPUivNd.js";import"./index-ClcD9ViR.js";import"./index-Brl4xq4Y.js";import h from"./user-CssntHaa.js";import w from"./settings-5LyT_Gvo.js";import M from"./log-out-K7g2kBzm.js";import Q from"./funnel-DlR6VGzI.js";import q from"./pencil-b3GEJP5P.js";import G from"./copy-m3bsxTJ7.js";import J from"./trash-2-CtCsxZDL.js";const K={title:"Components/DropdownMenu",component:o,parameters:{layout:"padded"}},g={minHeight:220},a={render:()=>n.jsx("div",{style:g,children:n.jsxs(o,{children:[n.jsx(r,{children:n.jsx(t,{variant:"secondary",children:"Open menu"})}),n.jsxs(s,{children:[n.jsx(e,{leadingIcon:n.jsx(h,{size:16}),children:"Profile"}),n.jsx(e,{leadingIcon:n.jsx(w,{size:16}),children:"Settings"}),n.jsx(e,{leadingIcon:n.jsx(M,{size:16}),children:"Log out"})]})]})})},i={name:"With avatars and images",render:()=>n.jsx("div",{style:{minHeight:280},children:n.jsxs(o,{defaultOpen:!0,children:[n.jsx(r,{children:n.jsx(t,{variant:"secondary",children:"Assign to"})}),n.jsxs(s,{children:[n.jsx(e,{leadingAvatar:{name:"Alex Rivera",src:D},description:"Engineering Manager",children:"Alex Rivera"}),n.jsx(e,{leadingAvatar:{name:"Marcus Lamont",color:"notice"},description:"Controller",active:!0,children:"Marcus Lamont"}),n.jsx(e,{leadingAvatar:{name:"Numos US",type:"entity",color:"info"},children:"Numos US"}),n.jsx(e,{leadingImage:D,description:"1.2 MB",children:"Portrait.png"})]})]})})},d={render:()=>n.jsx("div",{style:g,children:n.jsxs(o,{defaultOpen:!0,children:[n.jsx(r,{children:n.jsx(t,{variant:"secondary",children:"Open menu"})}),n.jsxs(s,{children:[n.jsx(e,{leadingIcon:n.jsx(h,{size:16}),children:"Profile"}),n.jsx(e,{leadingIcon:n.jsx(w,{size:16}),children:"Settings"}),n.jsx(e,{leadingIcon:n.jsx(M,{size:16}),children:"Log out"})]})]})})},l={render:()=>n.jsx("div",{style:g,children:n.jsxs(o,{defaultOpen:!0,children:[n.jsx(r,{children:n.jsx(t,{variant:"secondary",children:"Row actions"})}),n.jsxs(s,{children:[n.jsx(e,{leadingIcon:n.jsx(q,{size:16}),active:!0,children:"Edit"}),n.jsx(e,{leadingIcon:n.jsx(G,{size:16}),children:"Duplicate"}),n.jsx(e,{leadingIcon:n.jsx(J,{size:16}),disabled:!0,children:"Delete"})]})]})})},p={name:"DropdownMenuPanel (any input components)",render:()=>n.jsx("div",{style:{minHeight:380},children:n.jsxs(o,{defaultOpen:!0,children:[n.jsx(r,{children:n.jsx(t,{variant:"secondary",leadingIcon:n.jsx(Q,{size:16}),children:"Filters"})}),n.jsxs(U,{matchTriggerWidth:!1,style:{width:"20rem"},children:[n.jsx(H,{label:"Name contains",placeholder:"e.g. invoice",size:"md"}),n.jsx(Y,{label:"Only overdue",size:"md"}),n.jsx(k,{label:"Minimum amount",defaultValue:40,size:"md"})]})]})})},c={name:"Viewport collision (auto-flip)",render:()=>n.jsxs("div",{style:{minHeight:220},children:[n.jsx("p",{style:{margin:"0 0 1rem",font:"var(--type-paragraph-s-regular)",color:"var(--content-subtle)"},children:"This trigger sits fixed at the bottom-right corner of the preview — its menu automatically opens above and right-aligns instead of running off the edge below/to the right."}),n.jsx("div",{style:{position:"fixed",bottom:16,right:16},children:n.jsxs(o,{defaultOpen:!0,children:[n.jsx(r,{children:n.jsx(t,{variant:"secondary",children:"Corner menu"})}),n.jsxs(s,{children:[n.jsx(e,{leadingIcon:n.jsx(h,{size:16}),children:"Profile"}),n.jsx(e,{leadingIcon:n.jsx(w,{size:16}),children:"Settings"}),n.jsx(e,{leadingIcon:n.jsx(M,{size:16}),children:"Log out"})]})]})})]})},u={render:()=>n.jsx("div",{style:{display:"flex",gap:"var(--space-6)",...g},children:["sm","md","lg"].map(m=>n.jsxs(o,{defaultOpen:!0,size:m,children:[n.jsx(r,{children:n.jsx(t,{variant:"secondary",size:m,children:m})}),n.jsxs(s,{children:[n.jsx(e,{children:"First option"}),n.jsx(e,{children:"Second option"}),n.jsx(e,{children:"Third option"})]})]},m))})};var x,I,j;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <div style={PREVIEW_STYLE}>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="secondary">Open menu</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem leadingIcon={<User size={16} />}>Profile</DropdownMenuItem>
          <DropdownMenuItem leadingIcon={<Settings size={16} />}>Settings</DropdownMenuItem>
          <DropdownMenuItem leadingIcon={<LogOut size={16} />}>Log out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
}`,...(j=(I=a.parameters)==null?void 0:I.docs)==null?void 0:j.source}}};var v,f,y,z,S;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: "With avatars and images",
  render: () => <div style={{
    minHeight: 280
  }}>
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger>
          <Button variant="secondary">Assign to</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem leadingAvatar={{
          name: "Alex Rivera",
          src: personPhoto
        }} description="Engineering Manager">
            Alex Rivera
          </DropdownMenuItem>
          <DropdownMenuItem leadingAvatar={{
          name: "Marcus Lamont",
          color: "notice"
        }} description="Controller" active>
            Marcus Lamont
          </DropdownMenuItem>
          <DropdownMenuItem leadingAvatar={{
          name: "Numos US",
          type: "entity",
          color: "info"
        }}>Numos US</DropdownMenuItem>
          <DropdownMenuItem leadingImage={personPhoto} description="1.2 MB">
            Portrait.png
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
}`,...(y=(f=i.parameters)==null?void 0:f.docs)==null?void 0:y.source},description:{story:"Items can start with an avatar (`leadingAvatar`) or an image (`leadingImage`) instead of an icon, and carry a second line (`description`).",...(S=(z=i.parameters)==null?void 0:z.docs)==null?void 0:S.description}}};var T,O,P;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <div style={PREVIEW_STYLE}>
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger>
          <Button variant="secondary">Open menu</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem leadingIcon={<User size={16} />}>Profile</DropdownMenuItem>
          <DropdownMenuItem leadingIcon={<Settings size={16} />}>Settings</DropdownMenuItem>
          <DropdownMenuItem leadingIcon={<LogOut size={16} />}>Log out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
}`,...(P=(O=d.parameters)==null?void 0:O.docs)==null?void 0:P.source}}};var b,C,A;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => <div style={PREVIEW_STYLE}>
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger>
          <Button variant="secondary">Row actions</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem leadingIcon={<Pencil size={16} />} active>Edit</DropdownMenuItem>
          <DropdownMenuItem leadingIcon={<Copy size={16} />}>Duplicate</DropdownMenuItem>
          <DropdownMenuItem leadingIcon={<Trash2 size={16} />} disabled>Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
}`,...(A=(C=l.parameters)==null?void 0:C.docs)==null?void 0:A.source}}};var E,B,L;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: "DropdownMenuPanel (any input components)",
  render: () => <div style={{
    minHeight: 380
  }}>
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger>
          <Button variant="secondary" leadingIcon={<Filter size={16} />}>
            Filters
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuPanel matchTriggerWidth={false} style={{
        width: "20rem"
      }}>
          <TextInput label="Name contains" placeholder="e.g. invoice" size="md" />
          <Checkbox label="Only overdue" size="md" />
          <Slider label="Minimum amount" defaultValue={40} size="md" />
        </DropdownMenuPanel>
      </DropdownMenu>
    </div>
}`,...(L=(B=p.parameters)==null?void 0:B.docs)==null?void 0:L.source}}};var W,R,V;c.parameters={...c.parameters,docs:{...(W=c.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: "Viewport collision (auto-flip)",
  render: () => <div style={{
    minHeight: 220
  }}>
      <p style={{
      margin: "0 0 1rem",
      font: "var(--type-paragraph-s-regular)",
      color: "var(--content-subtle)"
    }}>
        This trigger sits fixed at the bottom-right corner of the preview — its menu automatically opens above and
        right-aligns instead of running off the edge below/to the right.
      </p>
      <div style={{
      position: "fixed",
      bottom: 16,
      right: 16
    }}>
        <DropdownMenu defaultOpen>
          <DropdownMenuTrigger>
            <Button variant="secondary">Corner menu</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem leadingIcon={<User size={16} />}>Profile</DropdownMenuItem>
            <DropdownMenuItem leadingIcon={<Settings size={16} />}>Settings</DropdownMenuItem>
            <DropdownMenuItem leadingIcon={<LogOut size={16} />}>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
}`,...(V=(R=c.parameters)==null?void 0:R.docs)==null?void 0:V.source}}};var _,N,F;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: "var(--space-6)",
    ...PREVIEW_STYLE
  }}>
      {(["sm", "md", "lg"] as const).map(size => <DropdownMenu key={size} defaultOpen size={size}>
          <DropdownMenuTrigger>
            <Button variant="secondary" size={size}>{size}</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>First option</DropdownMenuItem>
            <DropdownMenuItem>Second option</DropdownMenuItem>
            <DropdownMenuItem>Third option</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>)}
    </div>
}`,...(F=(N=u.parameters)==null?void 0:N.docs)==null?void 0:F.source}}};const X=["Default","WithAvatarsAndImages","OpenByDefault","WithActiveAndDisabled","FilterPanel","NearViewportCorner","Sizes"],cn=Object.freeze(Object.defineProperty({__proto__:null,Default:a,FilterPanel:p,NearViewportCorner:c,OpenByDefault:d,Sizes:u,WithActiveAndDisabled:l,WithAvatarsAndImages:i,__namedExportsOrder:X,default:K},Symbol.toStringTag,{value:"Module"}));export{a as D,p as F,c as N,u as S,l as W,cn as a,i as b};
