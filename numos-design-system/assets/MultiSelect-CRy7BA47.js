import{j as e}from"./jsx-runtime-BYYWji4R.js";import{useMDXComponents as s}from"./index-DUy19JZU.js";import{d as r,P as l,c,C as o}from"./index-DobTpSrq.js";import{M as a,D as d,W as h,E as p,b as m,a as x,S as u}from"./MultiSelect.stories-Y_vb-rc6.js";import"./index-ClcD9ViR.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./iframe-8YBwM4Yd.js";import"./index-Brl4xq4Y.js";import"./index-ClL5Gxbg.js";import"./index-DrFu-skq.js";import"./brandLogo-CkPUivNd.js";import"./x-8M16RbwM.js";import"./createLucideIcon-CB-0TapI.js";import"./Icon-BeLLTQTu.js";import"./chevron-down-BvO_IJ5v.js";import"./check-CNzaN5mj.js";import"./triangle-alert-DP5nfbtP.js";import"./info-M8l_MGNq.js";import"./circle-alert-DCWEdet2.js";import"./circle-check-BUQxGn7l.js";import"./arrow-left-B4dQWpr9.js";import"./chevron-up-XKEvZH9m.js";import"./chevron-right-DjmJ9Qh9.js";import"./sparkles-BGkPd9R1.js";import"./file-text-CVBO4J0q.js";import"./circle-plus-BIyj2I_j.js";import"./mic-Cs5li76X.js";import"./arrow-up-B8mFgxMJ.js";import"./panel-left-close-B9h_ChMe.js";import"./panel-left-open-BVQr6B3g.js";import"./log-out-K7g2kBzm.js";import"./arrow-down-SIcAbZDb.js";import"./search-Cpengdub.js";import"./funnel-DlR6VGzI.js";import"./chevron-left-C9vICWy7.js";import"./bell-dJEDpyJq.js";import"./minus-Bc6RCqTY.js";import"./lock-CFXbVHCG.js";import"./pencil-b3GEJP5P.js";import"./grip-horizontal-uiY_vnuU.js";import"./plus-CFQ8fSZr.js";import"./upload-CA1JUWqD.js";import"./file-WFOUBp-_.js";import"./trash-2-CtCsxZDL.js";import"./file-x-BZjeeFtU.js";import"./play-CfSXC4xN.js";import"./pause-Du-skLIo.js";import"./chartShapes-DrAbwZkd.js";import"./calendar-DQNx9KZJ.js";import"./undo-2-Dp11aCP9.js";import"./redo-2-C37NZhGB.js";import"./bold-Bwuh95HY.js";import"./italic-frOKtf2Y.js";import"./underline-CE2YM-oQ.js";import"./face-slightly-smiling-D4d6KlNC.js";import"./list-DQczBewf.js";import"./list-ordered-BXAVJb6E.js";import"./quote-aKKpUaQf.js";import"./strikethrough-DjihMOH_.js";import"./remove-formatting-BxX6qIMI.js";import"./settings-5LyT_Gvo.js";import"./users-D7iLkdj0.js";import"./radio-tower-Dv7pE3Ef.js";import"./telescope-B4FvPujs.js";import"./flask-conical-DehMN14T.js";import"./calendar-check-DTO-B1Qq.js";import"./scale-BU7aA_t8.js";import"./calculator-DkYseuOi.js";import"./banknote-arrow-up-C57S1h_Z.js";import"./inbox-CZnJlf16.js";import"./circle-x-CN48avIp.js";import"./square-centerline-dashed-horizontal-DoWox9pG.js";import"./ellipsis-vertical-Bt6GK3lC.js";import"./locate-fixed-BCah1ig-.js";function t(n){const i={code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...s(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{of:a}),`
`,e.jsx(i.h1,{id:"multiselect",children:"MultiSelect"}),`
`,e.jsxs(i.p,{children:['A multi-choice field — the "checkbox" side of the same distinction ',e.jsx(i.code,{children:"<Select>"})," draws for a single choice. Built on the same pieces: ",e.jsx(i.code,{children:"<DropdownMenu>"})," for the panel, ",e.jsx(i.code,{children:"<FieldLabel>"})," for the label, and ",e.jsx(i.code,{children:"<Label>"}),"'s own token classes for the removable chips."]}),`
`,e.jsx(l,{}),`
`,e.jsx(c,{}),`
`,e.jsx(i.h2,{id:"when-to-use",children:"When to use"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsx(i.li,{children:"Choosing any number of values from a list of options in a form."}),`
`,e.jsxs(i.li,{children:["Use ",e.jsx(i.code,{children:'status="error"'})," / ",e.jsx(i.code,{children:'"success"'})," with ",e.jsx(i.code,{children:"helpText"})," for validation feedback, exactly like ",e.jsx(i.code,{children:"<Select>"}),"/",e.jsx(i.code,{children:"<TextInput>"}),"."]}),`
`]}),`
`,e.jsx(i.h2,{id:"when-not-to-use",children:"When NOT to use"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsxs(i.li,{children:["Choosing exactly one value — ",e.jsx(i.code,{children:"<Select>"})," is the right primitive there, not this component with a 1-item cap bolted on."]}),`
`,e.jsx(i.li,{children:"More than ~10-ish options, or when users need to search — a searchable multi-select (typeahead) fits better; this component doesn't filter its list."}),`
`]}),`
`,e.jsx(i.h2,{id:"implementation",children:"Implementation"}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`import { MultiSelect } from "@numosai/ui";
import "@numosai/ui/styles.css"; // once, at your app entry

const options = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
];

<MultiSelect label="Fruit" placeholder="Select fruit" options={options} />
`})}),`
`,e.jsx(i.h3,{id:"controlled",children:"Controlled"}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`const [value, setValue] = useState<string[]>([]);

<MultiSelect label="Fruit" options={options} value={value} onChange={setValue} />
`})}),`
`,e.jsxs(i.h3,{id:"in-a-native-form",children:["In a native ",e.jsx(i.code,{children:"<form>"})]}),`
`,e.jsxs(i.p,{children:["Pass ",e.jsx(i.code,{children:"name"})," to render one hidden input per selected value (all sharing that ",e.jsx(i.code,{children:"name"}),"), so every value shows up via ",e.jsx(i.code,{children:"FormData.getAll(name)"})," — the same pattern a checkbox group's own values use, not a single hidden input like ",e.jsx(i.code,{children:"<Select>"}),"'s:"]}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`<MultiSelect name="fruit" label="Fruit" options={options} />
`})}),`
`,e.jsx(i.h3,{id:"with-validation",children:"With validation"}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`<MultiSelect
  label="Fruit"
  options={options}
  status="error"
  helpText="Please choose at least one fruit."
/>
`})}),`
`,e.jsx(i.h2,{id:"examples",children:"Examples"}),`
`,e.jsx(o,{of:d}),`
`,e.jsx(o,{of:h}),`
`,e.jsx(o,{of:p}),`
`,e.jsx(o,{of:m}),`
`,e.jsx(o,{of:x}),`
`,e.jsx(i.h2,{id:"sizes",children:"Sizes"}),`
`,e.jsxs(i.p,{children:[e.jsx(i.code,{children:"size"})," defaults to ",e.jsx(i.code,{children:'"md"'}),", the desktop default; inside a container — a ",e.jsx(i.code,{children:"<Form>"}),", ",e.jsx(i.code,{children:"<SettingsCard>"}),", ",e.jsx(i.code,{children:"<Modal>"}),", ",e.jsx(i.code,{children:"<Wizard>"})," or ",e.jsx(i.code,{children:"<Toolbar>"})," — it follows the container's size, and a form steps it up to ",e.jsx(i.code,{children:'"lg"'})," with everything else on mobile. Standalone, it keeps its size on mobile: there's no text field to focus, so no keyboard and no iOS zoom to prevent."]}),`
`,e.jsx(o,{of:u}),`
`,e.jsx(i.h2,{id:"the-field-shows-two-different-things-depending-on-openclosed",children:"The field shows two different things, depending on open/closed"}),`
`,e.jsxs(i.p,{children:["Confirmed from Figma: closed, the field shows a plain comma-joined text summary of the selected labels (truncated with an ellipsis, exactly like a single ",e.jsx(i.code,{children:"<Select>"}),"'s own value) — not chips. Chips only appear once the panel is open. A field that permanently grows chip-tall for every prior selection would make a long-selected field dominate the rest of the form; collapsing to a one-line summary when closed avoids that, at the cost of the chips' own remove buttons only being reachable while the panel is open."]}),`
`,e.jsxs(i.p,{children:["Each chip is ",e.jsx(i.code,{children:'<Label status="info">'}),"'s own token classes, not the ",e.jsx(i.code,{children:"<Label>"})," component itself — its ",e.jsx(i.code,{children:"trailingIcon"})," slot is intentionally ",e.jsx(i.code,{children:"aria-hidden"}),' (correct for a decorative icon), which would make a real "remove" button invisible to assistive tech if used that way. The remove button is a genuine focusable ',e.jsx(i.code,{children:'<button aria-label="Remove {value}">'})," instead, styled to match."]}),`
`,e.jsx(i.h2,{id:"clearing",children:"Clearing"}),`
`,e.jsx(i.p,{children:'Once the panel is open with a selection, the trailing chevron is replaced by a "Clear all" button — clicking it empties the selection without closing the panel, so you can immediately pick something else. Removing one chip at a time works the same way, both without toggling the panel closed (each stops its own click from reaching the field, which is what the chevron/trigger click listens for).'}),`
`,e.jsx(i.h2,{id:"selected-options-keep-their-checkmark-independent-of-hover",children:"Selected options keep their checkmark, independent of hover"}),`
`,e.jsxs(i.p,{children:["In the open panel, every already-selected option shows a trailing checkmark — not just the one currently hovered or keyboard-focused. Hover/keyboard-focus is its own real ",e.jsx(i.code,{children:":focus-visible"}),"/",e.jsx(i.code,{children:":hover"})," state on ",e.jsx(i.code,{children:"<DropdownMenuItem>"}),", unchanged from ",e.jsx(i.code,{children:"<Select>"}),`'s own panel; the checkmark is a second, independent signal for "this one is picked," since more than one can be at once. Clicking an option toggles it in or out of the selection without closing the panel (`,e.jsx(i.code,{children:"closeOnSelect={false}"}),"), unlike ",e.jsx(i.code,{children:"<Select>"}),", where any click is necessarily final."]}),`
`,e.jsx(i.h2,{id:"options",children:"Options"}),`
`,e.jsxs(i.p,{children:["Each option is ",e.jsx(i.code,{children:"{ value, label, disabled? }"}),". ",e.jsx(i.code,{children:"disabled"})," options are unclickable and skipped by keyboard navigation — both handled by ",e.jsx(i.code,{children:"<DropdownMenuItem>"}),", not reimplemented here."]}),`
`,e.jsx(i.h2,{id:"accessibility",children:"Accessibility"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsxs(i.li,{children:["The field is a ",e.jsx(i.code,{children:'role="button"'})," div, not a real ",e.jsx(i.code,{children:"<button>"})," — same reasoning as ",e.jsx(i.code,{children:"<Card>"}),": it needs to contain other real interactive controls (each chip's own remove button, and the clear-all button), and a ",e.jsx(i.code,{children:"<button>"})," can't legally contain another one. ",e.jsx(i.code,{children:"tabIndex"}),"/keyboard handling reproduce real button behavior (Enter and Space both open the panel) without that constraint."]}),`
`,e.jsxs(i.li,{children:["Sets ",e.jsx(i.code,{children:'aria-invalid="true"'})," automatically when ",e.jsx(i.code,{children:'status="error"'}),", and ",e.jsx(i.code,{children:'aria-disabled="true"'})," when ",e.jsx(i.code,{children:"disabled"})," (paired with ",e.jsx(i.code,{children:"pointer-events: none"})," in CSS, since a plain div has no native ",e.jsx(i.code,{children:"disabled"})," attribute to fall back on)."]}),`
`,e.jsxs(i.li,{children:["Options inherit ",e.jsx(i.code,{children:"<DropdownMenu>"}),"'s ",e.jsx(i.code,{children:'role="menu"'}),"/",e.jsx(i.code,{children:'role="menuitem"'})," structure — see ",e.jsx(i.code,{children:"<Select>"}),"'s own accessibility notes for the same ARIA ",e.jsx(i.em,{children:"menu"})," vs. ",e.jsx(i.em,{children:"listbox"})," caveat."]}),`
`]}),`
`,e.jsx(i.h2,{id:"props",children:"Props"}),`
`,e.jsxs(i.p,{children:["See the ",e.jsx(i.strong,{children:"Controls"})," table above for the full list, types, and defaults — generated automatically from the TypeScript types."]})]})}function Le(n={}){const{wrapper:i}={...s(),...n.components};return i?e.jsx(i,{...n,children:e.jsx(t,{...n})}):t(n)}export{Le as default};
