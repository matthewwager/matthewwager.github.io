import{j as t}from"./jsx-runtime-BYYWji4R.js";import{useMDXComponents as n}from"./index-DUy19JZU.js";import{d as r,P as a,c as l,C as i}from"./index-DobTpSrq.js";import{A as d,b as h,a as c}from"./Alert.stories-DwWRD02L.js";import"./index-ClcD9ViR.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./iframe-8YBwM4Yd.js";import"./index-Brl4xq4Y.js";import"./index-ClL5Gxbg.js";import"./index-DrFu-skq.js";import"./brandLogo-CkPUivNd.js";import"./x-8M16RbwM.js";import"./createLucideIcon-CB-0TapI.js";import"./Icon-BeLLTQTu.js";import"./chevron-down-BvO_IJ5v.js";import"./check-CNzaN5mj.js";import"./triangle-alert-DP5nfbtP.js";import"./info-M8l_MGNq.js";import"./circle-alert-DCWEdet2.js";import"./circle-check-BUQxGn7l.js";import"./arrow-left-B4dQWpr9.js";import"./chevron-up-XKEvZH9m.js";import"./chevron-right-DjmJ9Qh9.js";import"./sparkles-BGkPd9R1.js";import"./file-text-CVBO4J0q.js";import"./circle-plus-BIyj2I_j.js";import"./mic-Cs5li76X.js";import"./arrow-up-B8mFgxMJ.js";import"./panel-left-close-B9h_ChMe.js";import"./panel-left-open-BVQr6B3g.js";import"./log-out-K7g2kBzm.js";import"./arrow-down-SIcAbZDb.js";import"./search-Cpengdub.js";import"./funnel-DlR6VGzI.js";import"./chevron-left-C9vICWy7.js";import"./bell-dJEDpyJq.js";import"./minus-Bc6RCqTY.js";import"./lock-CFXbVHCG.js";import"./pencil-b3GEJP5P.js";import"./grip-horizontal-uiY_vnuU.js";import"./plus-CFQ8fSZr.js";import"./upload-CA1JUWqD.js";import"./file-WFOUBp-_.js";import"./trash-2-CtCsxZDL.js";import"./file-x-BZjeeFtU.js";import"./play-CfSXC4xN.js";import"./pause-Du-skLIo.js";import"./chartShapes-DrAbwZkd.js";import"./calendar-DQNx9KZJ.js";import"./undo-2-Dp11aCP9.js";import"./redo-2-C37NZhGB.js";import"./bold-Bwuh95HY.js";import"./italic-frOKtf2Y.js";import"./underline-CE2YM-oQ.js";import"./face-slightly-smiling-D4d6KlNC.js";import"./list-DQczBewf.js";import"./list-ordered-BXAVJb6E.js";import"./quote-aKKpUaQf.js";import"./strikethrough-DjihMOH_.js";import"./remove-formatting-BxX6qIMI.js";import"./settings-5LyT_Gvo.js";import"./users-D7iLkdj0.js";import"./radio-tower-Dv7pE3Ef.js";import"./telescope-B4FvPujs.js";import"./flask-conical-DehMN14T.js";import"./calendar-check-DTO-B1Qq.js";import"./scale-BU7aA_t8.js";import"./calculator-DkYseuOi.js";import"./banknote-arrow-up-C57S1h_Z.js";import"./inbox-CZnJlf16.js";import"./circle-x-CN48avIp.js";import"./square-centerline-dashed-horizontal-DoWox9pG.js";import"./ellipsis-vertical-Bt6GK3lC.js";import"./locate-fixed-BCah1ig-.js";function o(s){const e={code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...n(),...s.components};return t.jsxs(t.Fragment,{children:[t.jsx(r,{of:d}),`
`,t.jsx(e.h1,{id:"alert",children:"Alert"}),`
`,t.jsxs(e.p,{children:["A toast/snackbar — a status notification that floats over the page and dismisses itself, manually or after a delay. Renders the exact same card as ",t.jsx(e.code,{children:"<Banner>"}),` (matching Figma's visually-identical "Alert" and "Toast" components), portaled to a screen edge with a position-aware slide transition.`]}),`
`,t.jsxs(e.p,{children:["Click ",t.jsx(e.strong,{children:"Show alert"})," below, then use Controls to change status, position, or switch dismissal between manual (close button only) and auto (a delay in ms)."]}),`
`,t.jsx(a,{}),`
`,t.jsx(l,{}),`
`,t.jsx("p",{style:{fontSize:"var(--text-sm)",color:"var(--content-subtle)"},children:t.jsxs(e.p,{children:["The ",t.jsx("code",{children:"Dismiss"})," control and its delay field aren't real ",t.jsx(e.code,{children:"<Alert>"}),` props — they're a small wrapper this Storybook example uses to drive a live demo, since Alert itself doesn't have a single "show it" prop (see Implementation below for the real API).`]})}),`
`,t.jsx(e.h2,{id:"when-to-use",children:"When to use"}),`
`,t.jsxs(e.ul,{children:[`
`,t.jsx(e.li,{children:'Confirming the result of an action the user just took ("Changes saved", "Payment failed") without blocking the page.'}),`
`,t.jsxs(e.li,{children:["Anything that should disappear on its own — pair with ",t.jsx(e.code,{children:"autoDismissDelay"}),"."]}),`
`]}),`
`,t.jsx(e.h2,{id:"when-not-to-use",children:"When NOT to use"}),`
`,t.jsxs(e.ul,{children:[`
`,t.jsxs(e.li,{children:["For a persistent, in-page status message — use ",t.jsx(e.code,{children:"<Banner>"})," instead (no portal, no timer, no transition, stays until the user or your app removes it)."]}),`
`,t.jsxs(e.li,{children:["For anything the user must act on before continuing — that's a ",t.jsx(e.code,{children:"<Modal>"}),", not a toast."]}),`
`]}),`
`,t.jsx(e.h2,{id:"implementation",children:"Implementation"}),`
`,t.jsxs(e.p,{children:["Alert doesn't manage its own presence — you control whether it's mounted, and ",t.jsx(e.code,{children:"onDismiss"})," tells you when it's safe to unmount (after the exit transition finishes, not before)."]}),`
`,t.jsx(e.pre,{children:t.jsx(e.code,{className:"language-tsx",children:`import { useState } from "react";
import { Alert, Button } from "@numosai/ui";
import "@numosai/ui/styles.css"; // once, at your app entry

function SaveButton() {
  const [shown, setShown] = useState(false);

  return (
    <>
      <Button onClick={() => setShown(true)}>Save</Button>
      {shown && (
        <Alert
          status="positive"
          title="Changes saved"
          position="bottom-center"
          autoDismissDelay={3000}
          onDismiss={() => setShown(false)}
        />
      )}
    </>
  );
}
`})}),`
`,t.jsxs(e.p,{children:["Auto-dismiss is just passing a delay instead of leaving ",t.jsx(e.code,{children:"autoDismissDelay"})," undefined — try switching the ",t.jsx(e.code,{children:"Dismiss"})," control above from manual to auto to see it:"]}),`
`,t.jsx(e.pre,{children:t.jsx(e.code,{className:"language-tsx",children:`<Alert status="positive" title="Changes saved" autoDismissDelay={3000} onDismiss={...} />
`})}),`
`,t.jsx(e.h3,{id:"multiple-alerts-stack-automatically",children:"Multiple alerts stack automatically"}),`
`,t.jsxs(e.p,{children:["Alerts floated to the same ",t.jsx(e.code,{children:"position"})," share one viewport and stack — you don't need to coordinate this yourself."]}),`
`,t.jsx(i,{of:h}),`
`,t.jsx(e.h2,{id:"positions",children:"Positions"}),`
`,t.jsxs(e.p,{children:[t.jsx(e.code,{children:"position"})," sets which screen edge the alert anchors to (default ",t.jsx(e.code,{children:'"bottom-center"'}),"). The slide direction follows the vertical half of the position — top positions slide down, bottom positions slide up — regardless of left/center/right alignment."]}),`
`,t.jsx(i,{of:c}),`
`,t.jsx(e.h2,{id:"behavior",children:"Behavior"}),`
`,t.jsxs(e.ul,{children:[`
`,t.jsxs(e.li,{children:[t.jsx(e.strong,{children:"Enter"}),": mounts hidden, then slides/fades in from its anchored edge on the next frame."]}),`
`,t.jsxs(e.li,{children:[t.jsx(e.strong,{children:"Exit"}),": triggered by the close button or ",t.jsx(e.code,{children:"autoDismissDelay"}),". Plays the reverse transition, and only calls ",t.jsx(e.code,{children:"onDismiss"})," once that transition actually finishes — remove the ",t.jsx(e.code,{children:"<Alert>"})," from your tree in that callback, not before."]}),`
`,t.jsxs(e.li,{children:[t.jsx(e.strong,{children:"Stacking"}),": alerts at the same ",t.jsx(e.code,{children:"position"})," share a single fixed viewport element (created on demand, removed once empty) so they stack instead of overlapping. Bottom positions stack with the newest closest to the edge; top positions stack with the newest closest to the edge as well."]}),`
`,t.jsxs(e.li,{children:[t.jsx(e.strong,{children:"Not handled yet"}),": pausing the auto-dismiss timer on hover, and a queue/limit for how many toasts can stack at once. Both are common toast-library features this doesn't have — worth adding if you need them."]}),`
`]}),`
`,t.jsx(e.h2,{id:"accessibility",children:"Accessibility"}),`
`,t.jsxs(e.ul,{children:[`
`,t.jsxs(e.li,{children:["Renders with ",t.jsx(e.code,{children:'role="alert"'})," (inherited from ",t.jsx(e.code,{children:"<Banner>"}),") — an assertive ARIA live region, so screen readers announce it as soon as it's inserted."]}),`
`,t.jsxs(e.li,{children:["The close button has ",t.jsx(e.code,{children:'aria-label="Dismiss"'}),"."]}),`
`]})]})}function Ft(s={}){const{wrapper:e}={...n(),...s.components};return e?t.jsx(e,{...s,children:t.jsx(o,{...s})}):o(s)}export{Ft as default};
