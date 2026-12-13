"use client";

import { useState } from "react";
import { Attachment, Attachments, AspectRatio, Button, Collapsible, CollapsibleTrigger, CollapsibleContent, Combobox, Confirmation, Context, Field, FieldLabel, FieldDescription, FieldSet, FieldLegend, Input, InputGroup, InputGroupAddon, InputGroupInput, InputGroupButton, Item, ItemContent, ItemTitle, ItemDescription, ItemActions, NativeSelect, Sources, InlineCitation, Toggle, Trace, TraceStep, Tool, Reasoning, Terminal } from "skyloom-ui";
import { playground, fieldStyles } from "./playground-model";

function ConfirmationDemo({ status }: { status: "requested" | "pending" | "approved" | "denied" }) {
  const [decision, setDecision] = useState<typeof status>(status);
  return <Confirmation title="Apply the suggested changes?" description="Review the proposed update before continuing." status={decision} onApprove={() => setDecision("approved")} onDeny={() => setDecision("denied")} />;
}
function AttachmentDemo({ variant }: { variant: "outline" | "soft" | "compact" }) {
  const [visible, setVisible] = useState(true);
  return <Attachments>{visible ? <Attachment name="design-notes.md" mediaType="text/markdown" variant={variant} onRemove={() => setVisible(false)} /> : <Button variant="outline" onClick={() => setVisible(true)}>Restore attachment</Button>}</Attachments>;
}
const sources = [
  { url: "/docs/components", title: "Component library", description: "Explore controls and layout patterns." },
  { url: "/docs/ai-elements", title: "AI elements", description: "Build conversations and review agent activity." },
];

export const foundationPlaygrounds = {
  collapsible: playground({
    choices: { defaultOpen: ["false", "true"] }, imports: "Collapsible, CollapsibleTrigger, CollapsibleContent",
    render: v => <Collapsible key={v.defaultOpen} defaultOpen={v.defaultOpen === "true"}><CollapsibleTrigger>Build details</CollapsibleTrigger><CollapsibleContent>All checks passed.</CollapsibleContent></Collapsible>,
    code: v => `<Collapsible defaultOpen={${v.defaultOpen}}>\n  <CollapsibleTrigger>Build details</CollapsibleTrigger>\n  <CollapsibleContent>All checks passed.</CollapsibleContent>\n</Collapsible>`,
  }),
  "native-select": playground({
    choices: { variant: fieldStyles, disabled: ["false", "true"] }, imports: "NativeSelect",
    render: v => <NativeSelect aria-label="Environment" variant={v.variant} disabled={v.disabled === "true"}><option>Development</option><option>Production</option></NativeSelect>,
    code: v => `<NativeSelect aria-label="Environment" variant="${v.variant}" disabled={${v.disabled}}>\n  <option>Development</option>\n  <option>Production</option>\n</NativeSelect>`,
  }),
  "input-group": playground({
    choices: { variant: ["outline", "soft", "underline"] }, imports: "InputGroup, InputGroupAddon, InputGroupInput, InputGroupButton",
    render: v => <InputGroup variant={v.variant}><InputGroupAddon>/docs/</InputGroupAddon><InputGroupInput aria-label="Documentation path" placeholder="components" /><InputGroupAddon align="inline-end"><InputGroupButton aria-label="Copy example path" onClick={() => navigator.clipboard?.writeText("/docs/components")}>Copy</InputGroupButton></InputGroupAddon></InputGroup>,
    code: v => `<InputGroup variant="${v.variant}">\n  <InputGroupAddon>/docs/</InputGroupAddon>\n  <InputGroupInput aria-label="Documentation path" placeholder="components" />\n  <InputGroupAddon align="inline-end"><InputGroupButton aria-label="Copy example path" onClick={() => navigator.clipboard?.writeText("/docs/components")}>Copy</InputGroupButton></InputGroupAddon>\n</InputGroup>`,
  }),
  field: playground({
    choices: { orientation: ["vertical", "horizontal", "responsive"] }, imports: "FieldSet, FieldLegend, Field, FieldLabel, FieldDescription, Input", setup: () => 'const id = useId();',
    render: v => <FieldSet><FieldLegend>Profile</FieldLegend><Field orientation={v.orientation}><FieldLabel htmlFor={`profile-${v.orientation}`}>Display name</FieldLabel><Input id={`profile-${v.orientation}`} aria-describedby={`hint-${v.orientation}`} placeholder="Your name" /></Field><FieldDescription id={`hint-${v.orientation}`}>Shown to your teammates.</FieldDescription></FieldSet>,
    code: v => `<FieldSet>\n  <FieldLegend>Profile</FieldLegend>\n  <Field orientation="${v.orientation}"><FieldLabel htmlFor={id}>Display name</FieldLabel><Input id={id} aria-describedby={id + "-hint"} /></Field>\n  <FieldDescription id={id + "-hint"}>Shown to your teammates.</FieldDescription>\n</FieldSet>`,
  }),
  item: playground({
    choices: { variant: ["default", "outline", "muted", "accent"], size: ["default", "sm"] }, imports: "Item, ItemContent, ItemTitle, ItemDescription, ItemActions, Button",
    render: v => <Item {...v}><ItemContent><ItemTitle>Project documentation</ItemTitle><ItemDescription>A shared reference for your team.</ItemDescription></ItemContent><ItemActions><Button asChild variant="outline"><a href="/docs/components">Read docs</a></Button></ItemActions></Item>,
    code: v => `<Item variant="${v.variant}" size="${v.size}">\n  <ItemContent><ItemTitle>Project documentation</ItemTitle><ItemDescription>A shared reference for your team.</ItemDescription></ItemContent>\n  <ItemActions><Button asChild variant="outline"><a href="/docs/components">Read docs</a></Button></ItemActions>\n</Item>`,
  }),
  toggle: playground({
    choices: { variant: ["ghost", "outline", "soft"], disabled: ["false", "true"] }, imports: "Toggle",
    render: v => <Toggle variant={v.variant} disabled={v.disabled === "true"}>Bold</Toggle>,
    code: v => `<Toggle variant="${v.variant}" disabled={${v.disabled}}>Bold</Toggle>`,
  }),
  combobox: playground({
    choices: { variant: ["outline", "soft"], disabled: ["false", "true"] }, imports: "Combobox",
    render: v => <Combobox label="Model" variant={v.variant} disabled={v.disabled === "true"} options={[{ value: "fast", label: "Fast model" }, { value: "balanced", label: "Balanced model" }, { value: "unavailable", label: "Unavailable model", disabled: true }]} />,
    code: v => `<Combobox label="Model" variant="${v.variant}" disabled={${v.disabled}} options={[\n  { value: "fast", label: "Fast model" },\n  { value: "balanced", label: "Balanced model" },\n  { value: "unavailable", label: "Unavailable model", disabled: true },\n]} />`,
  }),
  "aspect-ratio": playground({
    choices: { ratio: ["1", "1.7777777778", "1.3333333333"] }, imports: "AspectRatio",
    render: v => <AspectRatio ratio={Number(v.ratio)} className="grid place-items-center rounded-surface bg-muted text-muted-foreground">Media preview</AspectRatio>,
    code: v => `<AspectRatio ratio={${v.ratio}} className="grid place-items-center rounded-surface bg-muted text-muted-foreground">Media preview</AspectRatio>`,
  }),
  attachment: playground({
    choices: { variant: ["outline", "soft", "compact"] }, imports: "Attachments, Attachment, Button", setup: () => "const [visible, setVisible] = useState(true);",
    render: v => <AttachmentDemo variant={v.variant} />,
    code: v => `<Attachments>{visible ? <Attachment name="design-notes.md" mediaType="text/markdown" variant="${v.variant}" onRemove={() => setVisible(false)} /> : <Button onClick={() => setVisible(true)}>Restore attachment</Button>}</Attachments>`,
  }),
  confirmation: playground({
    choices: { status: ["requested", "pending", "approved", "denied"] }, imports: "Confirmation", setup: v => `const [status, setStatus] = useState<"requested" | "pending" | "approved" | "denied">("${v.status}");`,
    render: v => <ConfirmationDemo key={v.status} status={v.status} />,
    code: () => `<Confirmation title="Apply the suggested changes?" description="Review the proposed update before continuing." status={status} onApprove={() => setStatus("approved")} onDeny={() => setStatus("denied")} />`,
  }),
  sources: playground({
    choices: { variant: ["list", "cards"] }, imports: "Sources, InlineCitation",
    render: v => <div className="grid gap-stack"><p className="text-label">Built from <InlineCitation source={sources[0]}>composable patterns</InlineCitation>.</p><Sources variant={v.variant} sources={sources} defaultOpen /></div>,
    code: v => `<div className="grid gap-stack">\n  <p>Built from <InlineCitation source={${JSON.stringify(sources[0])}}>composable patterns</InlineCitation>.</p>\n  <Sources variant="${v.variant}" defaultOpen sources={${JSON.stringify(sources)}} />\n</div>`,
  }),
  "context-usage": playground({
    choices: { variant: ["default", "compact"], usedTokens: ["24000", "90000", "100000"] }, imports: "Context",
    render: v => <Context variant={v.variant} usedTokens={Number(v.usedTokens)} maxTokens={100000} />,
    code: v => `<Context variant="${v.variant}" usedTokens={${v.usedTokens}} maxTokens={100000} />`,
  }),
  trace: playground({
    choices: { variant: ["default", "outline", "soft"], status: ["pending", "running", "complete", "error"] }, imports: "Trace, TraceStep",
    render: v => <Trace variant={v.variant}><TraceStep title="Read project files" status="complete" /><TraceStep title="Check component contracts" status={v.status}>Validated exports, labels, and theme tokens.</TraceStep></Trace>,
    code: v => `<Trace variant="${v.variant}">\n  <TraceStep title="Read project files" status="complete" />\n  <TraceStep title="Check component contracts" status="${v.status}">Validated exports, labels, and theme tokens.</TraceStep>\n</Trace>`,
  }),
  "ai-tool": playground({
    choices: { status: ["pending", "running", "complete", "error"] }, imports: "Tool",
    render: v => <Tool title="Search documentation" status={v.status} input={'{"query":"components"}'} output={v.status === "complete" ? "Found 3 references." : undefined} error={v.status === "error" ? "Search unavailable. Try again." : undefined} defaultOpen />,
    code: v => `<Tool title="Search documentation" status="${v.status}" input={'{"query":"components"}'} ${v.status === "complete" ? 'output="Found 3 references." ' : ""}${v.status === "error" ? 'error="Search unavailable. Try again." ' : ""}defaultOpen />`,
  }),
  reasoning: playground({
    choices: { status: ["running", "complete"] }, imports: "Reasoning",
    render: v => <Reasoning status={v.status} defaultOpen>Compared the public component APIs and identified missing controls.</Reasoning>,
    code: v => `<Reasoning status="${v.status}" defaultOpen>Compared the public component APIs and identified missing controls.</Reasoning>`,
  }),
  terminal: playground({
    choices: { status: ["running", "complete", "error"] }, imports: "Terminal",
    render: v => <Terminal status={v.status} output={v.status === "error" ? "$ ./check\nOne check failed." : "$ ./check\nChecking component contracts..."} />,
    code: v => `<Terminal status="${v.status}" output={${JSON.stringify(v.status === "error" ? "$ ./check\nOne check failed." : "$ ./check\nChecking component contracts...")}} />`,
  }),
};
