"use client";
import { useState, useId } from "react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, Bubble, BubbleContent, BubbleGroup, Button, Calendar, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, ChainOfThought, ChainOfThoughtContent, ChainOfThoughtHeader, ChainOfThoughtStep, Chat, Checkpoint, Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger, DatePicker, DirectionProvider, Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, FileTree, HoverCard, HoverCardContent, HoverCardTrigger, InlineCitation, Input, InputOTP, InputOTPGroup, InputOTPSlot, Label, Marker, MarkerContent, Menubar, MenubarCheckboxItem, MenubarContent, MenubarMenu, MenubarTrigger, Message, MessageContent, MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport, ModelSelector, NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, Plan, PromptInput, Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoices, QuestionnaireError, QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious, QuestionnaireProgress, QuestionnaireSubmit, QuestionnaireTitle, Queue, ResizableHandle, ResizablePanel, ResizablePanelGroup, ScrollArea, StackTrace, Subagent, Suggestion, Task, TestResults, Toaster, ToggleGroup, ToggleGroupItem, Typography, TypographyH2, TypographyInlineCode, TypographyMuted, TypographyP, toast } from "skyloom-ui";
import { playground } from "./playground-model";

function AlertDialogExample({ choice }: { choice: "default" | "sm" }) {
const [discarded, setDiscarded] = useState(false);
return (<AlertDialog>
  <AlertDialogTrigger asChild><Button variant="outline">{discarded ? "Discarded" : "Discard draft"}</Button></AlertDialogTrigger>
  <AlertDialogContent size={choice}>
    <AlertDialogHeader>
      <AlertDialogTitle>Discard this draft?</AlertDialogTitle>
      <AlertDialogDescription>Unsaved changes will be lost.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction variant="destructive" onClick={() => setDiscarded(true)}>Discard</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>);
}

function CalendarExample({ choice }: { choice: "label" | "dropdown" }) {
const [day, setDay] = useState<Date>();
return (<Calendar className="rounded-lg border" mode="single" captionLayout={choice} selected={day} onSelect={setDay} defaultMonth={new Date(2026, 11)} />);
}

function CommandExample({ choice }: { choice: "true" | "false" }) {
const [actionName, setChoice] = useState("Choose a command");
return (<div className="grid gap-control">
  <Command className="rounded-xl border" shouldFilter={choice === "true"}>
    <CommandInput placeholder="Search actions" aria-label="Search actions" />
    <CommandList>
      <CommandEmpty>No matches</CommandEmpty>
      <CommandGroup heading="Workspace">
        {["Create project", "Open settings", "Invite teammate"].map(action => <CommandItem key={action} onSelect={() => setChoice(action)}>{action}</CommandItem>)}
      </CommandGroup>
    </CommandList>
  </Command>
  <output>{actionName}</output>
</div>);
}

function ContextMenuExample({ choice }: { choice: "false" | "true" }) {
const [name, setName] = useState("Sketch.svg");
return (<ContextMenu>
  <ContextMenuTrigger className="sky-focus flex min-h-preview w-full items-center justify-center rounded-xl border border-dashed" tabIndex={0}>{name}</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem inset={choice === "true"} onSelect={() => setName("Archive.zip")}>Archive</ContextMenuItem>
    <ContextMenuItem inset={choice === "true"} onSelect={() => setName("Sketch.svg")}>Restore</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>);
}

function LabelExample({ choice }: { choice: "true" | "false" }) {
const id = useId();
return (<div className="grid gap-control">
  <Label htmlFor={id}>Team name{choice === "true" && " *"}</Label>
  <Input id={id} required={choice === "true"} placeholder="Studio" />
</div>);
}

function MenubarExample({ choice }: { choice: "false" | "true" }) {
const [enabled, setEnabled] = useState<string[]>([]);
return (<Menubar>
  {["File", "View"].map(menu => <MenubarMenu key={menu}>
    <MenubarTrigger>{menu}</MenubarTrigger>
    <MenubarContent>
      <MenubarCheckboxItem disabled={choice === "true"} checked={enabled.includes(menu)} onCheckedChange={on => setEnabled(on ? [...enabled, menu] : enabled.filter(value => value !== menu))}>
        {menu === "File" ? "Auto save" : "Show guides"}
      </MenubarCheckboxItem>
    </MenubarContent>
  </MenubarMenu>)}
</Menubar>);
}

function QuestionnaireExample({ choice }: { choice: "letters" | "numbers" }) {
const [answer, setAnswer] = useState("");
return (<Questionnaire shortcuts={choice} onSubmit={event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setAnswer([data.get("format"), data.get("frequency")].join(" · "));
  }}>
  <QuestionnaireProgress />
  <QuestionnaireItem name="format" required>
    <QuestionnaireTitle>Choose a report format</QuestionnaireTitle>
    <QuestionnaireChoices>
      <QuestionnaireChoice value="PDF">PDF</QuestionnaireChoice>
      <QuestionnaireChoice value="CSV">CSV</QuestionnaireChoice>
    </QuestionnaireChoices>
    <QuestionnaireError />
    <QuestionnaireActions><QuestionnaireNext>Continue</QuestionnaireNext></QuestionnaireActions>
  </QuestionnaireItem>
  <QuestionnaireItem name="frequency" required>
    <QuestionnaireTitle>How often?</QuestionnaireTitle>
    <QuestionnaireChoices>
      <QuestionnaireChoice value="Daily">Daily</QuestionnaireChoice>
      <QuestionnaireChoice value="Weekly">Weekly</QuestionnaireChoice>
    </QuestionnaireChoices>
    <QuestionnaireError />
    <QuestionnaireActions><QuestionnairePrevious>Back</QuestionnairePrevious><QuestionnaireSubmit>Save</QuestionnaireSubmit></QuestionnaireActions>
  </QuestionnaireItem>
  <output>{answer}</output>
</Questionnaire>);
}

function ToastExample({ choice }: { choice: "success" | "info" | "warning" | "error" }) {
const id = useId();
return (<>
  <Button variant="outline" onClick={() => toast[choice]("Export update", { toasterId: id, description: "Check the activity log for details." })}>Show notification</Button>
  <Toaster id={id} closeButton />
</>);
}

function ChatExample({ choice }: { choice: "bubble" | "plain" | "outline" | "soft" }) {
const [input, setInput] = useState("");
const [messages, setMessages] = useState(["Try a local echo."]);
return (<div className="grid gap-stack">
  <Chat className="h-preview">
    {messages.map((text, index) => <MessageScrollerItem key={index} messageId={String(index)}>
      <Message from={index % 2 ? "user" : "assistant"} variant={choice}><MessageContent>{text}</MessageContent></Message>
    </MessageScrollerItem>)}
  </Chat>
  <PromptInput label="Local chat" value={input} onValueChange={setInput} onSubmit={text => {
    setMessages(current => [...current, text, "Echo: " + text]);
    setInput("");
  }} />
</div>);
}

function CheckpointExample({ choice }: { choice: "false" | "true" }) {
const [saved, setSaved] = useState(false);
return (<Checkpoint label={saved ? "Restored" : "Restore"} disabled={choice === "true" || saved} onRestore={() => setSaved(true)}>Draft v2</Checkpoint>);
}

function FileTreeExample({ choice }: { choice: "true" | "false" }) {
const [file, setFile] = useState("src/app.tsx");
return (<FileTree defaultExpanded={choice === "true"} selected={file} onSelect={setFile} files={[
  { type: "folder", name: "src", path: "src", children: [
    { type: "file", name: "app.tsx", path: "src/app.tsx" },
    { type: "file", name: "styles.css", path: "src/styles.css" }
  ] },
  { type: "file", name: "README.md", path: "README.md" }
]} />);
}

function QueueExample({ choice }: { choice: "pending" | "running" | "complete" | "error" }) {
const [removed, setRemoved] = useState<string[]>([]);
return (<Queue onRemove={id => setRemoved(current => [...current, id])} items={([
  {id:"search", title:"Find examples", status:"complete"},
  {id:"save", title:"Save report", status: choice}
] as const).filter(item => !removed.includes(item.id))} />);
}

function StackTraceExample({ choice }: { choice: "TypeError" | "RangeError" }) {
const [file, setFile] = useState("");
return (<div className="grid gap-control">
  <StackTrace error={choice + " · Invalid record"} onFrameSelect={frame => setFile(frame.file)} frames={[
    {id:"1", functionName:"validate", file:"schema.ts", line:7, column:2},
    {id:"2", functionName:"load", file:"app.ts", line:23, column:4}
  ]} />
  <output>{file}</output>
</div>);
}

function SuggestionExample({ choice }: { choice: "outline" | "soft" | "ghost" }) {
const [draft, setDraft] = useState("");
return (<div className="grid justify-items-start gap-stack">
  <Suggestion variant={choice} onSelect={setDraft}>Summarize changes</Suggestion>
  <Input aria-label="Suggested draft" value={draft} onChange={event => setDraft(event.target.value)} />
</div>);
}

function TestResultsExample({ choice }: { choice: "failed" | "passed" | "running" | "skipped" }) {
const errors: Record<string, string> = {failed: "Expected an empty value."};
return (<TestResults suites={[{ id: "forms", name: "Form tests", tests: [
  {id:"submit", name:"Submit", status:"passed", durationMs:14},
  {id:"reset", name:"Reset fields", status: choice, error: errors[choice]}
]}]} />);
}

export const catalogPlaygrounds = {
"alert-dialog": playground({choices:{size:["default","sm"]}, imports: "AlertDialog, AlertDialogTrigger, Button, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction",
setup: () => `const [discarded, setDiscarded] = useState(false);`,
render: ({size: choice}) => (<AlertDialogExample key={choice} choice={choice}/>),
code: ({size: choice}) => `<AlertDialog>
  <AlertDialogTrigger asChild><Button variant="outline">{discarded ? "Discarded" : "Discard draft"}</Button></AlertDialogTrigger>
  <AlertDialogContent size="${choice}">
    <AlertDialogHeader>
      <AlertDialogTitle>Discard this draft?</AlertDialogTitle>
      <AlertDialogDescription>Unsaved changes will be lost.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction variant="destructive" onClick={() => setDiscarded(true)}>Discard</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`
}),
"bubble": playground({choices:{variant:["default","secondary","muted","tinted","ghost"]}, imports: "BubbleGroup, Bubble, BubbleContent",
render: ({variant: choice}) => (<BubbleGroup>
  <Bubble variant="secondary"><BubbleContent>Can we ship today?</BubbleContent></Bubble>
  <Bubble variant={choice} align="end"><BubbleContent>The checks passed.</BubbleContent></Bubble>
</BubbleGroup>),
code: ({variant: choice}) => `<BubbleGroup>
  <Bubble variant="secondary"><BubbleContent>Can we ship today?</BubbleContent></Bubble>
  <Bubble variant="${choice}" align="end"><BubbleContent>The checks passed.</BubbleContent></Bubble>
</BubbleGroup>`
}),
"calendar": playground({choices:{captionLayout:["label","dropdown"]}, imports: "Calendar",
setup: () => `const [day, setDay] = useState<Date>();`,
render: ({captionLayout: choice}) => (<CalendarExample key={choice} choice={choice}/>),
code: ({captionLayout: choice}) => `<Calendar className="rounded-lg border" mode="single" captionLayout="${choice}" selected={day} onSelect={setDay} defaultMonth={new Date(2026, 11)} />`
}),
"carousel": playground({choices:{loop:["true","false"]}, imports: "Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext",
render: ({loop: choice}) => (<div className="px-tile">
  <Carousel opts={{ loop: choice === "true" }}>
    <CarouselContent>
      {["Discover", "Design", "Deliver"].map(label => <CarouselItem key={label}>
        <div className="grid min-h-preview place-items-center rounded-control bg-muted">{label}</div>
      </CarouselItem>)}
    </CarouselContent>
    <CarouselPrevious /><CarouselNext />
  </Carousel>
</div>),
code: ({loop: choice}) => `<div className="px-tile">
  <Carousel opts={{ loop: ${choice} }}>
    <CarouselContent>
      {["Discover", "Design", "Deliver"].map(label => <CarouselItem key={label}>
        <div className="grid min-h-preview place-items-center rounded-control bg-muted">{label}</div>
      </CarouselItem>)}
    </CarouselContent>
    <CarouselPrevious /><CarouselNext />
  </Carousel>
</div>`
}),
"command": playground({choices:{filter:["true","false"]}, imports: "Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem",
setup: () => `const [actionName, setChoice] = useState("Choose a command");`,
render: ({filter: choice}) => (<CommandExample key={choice} choice={choice}/>),
code: ({filter: choice}) => `<div className="grid gap-control">
  <Command className="rounded-xl border" shouldFilter={${choice}}>
    <CommandInput placeholder="Search actions" aria-label="Search actions" />
    <CommandList>
      <CommandEmpty>No matches</CommandEmpty>
      <CommandGroup heading="Workspace">
        {["Create project", "Open settings", "Invite teammate"].map(action => <CommandItem key={action} onSelect={() => setChoice(action)}>{action}</CommandItem>)}
      </CommandGroup>
    </CommandList>
  </Command>
  <output>{actionName}</output>
</div>`
}),
"context-menu": playground({choices:{inset:["false","true"]}, imports: "ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem",
setup: () => `const [name, setName] = useState("Sketch.svg");`,
render: ({inset: choice}) => (<ContextMenuExample key={choice} choice={choice}/>),
code: ({inset: choice}) => `<ContextMenu>
  <ContextMenuTrigger className="sky-focus flex min-h-preview w-full items-center justify-center rounded-xl border border-dashed" tabIndex={0}>{name}</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem inset={${choice}} onSelect={() => setName("Archive.zip")}>Archive</ContextMenuItem>
    <ContextMenuItem inset={${choice}} onSelect={() => setName("Sketch.svg")}>Restore</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`
}),
"date-picker": playground({choices:{disabled:["false","true"]}, imports: "DatePicker",
render: ({disabled: choice}) => (<DatePicker name="release" label="Release date" placeholder="Choose release date" disabled={choice === "true"} />),
code: ({disabled: choice}) => `<DatePicker name="release" label="Release date" placeholder="Choose release date" disabled={${choice}} />`
}),
"direction": playground({choices:{dir:["rtl","ltr"]}, imports: "DirectionProvider, ToggleGroup, ToggleGroupItem",
render: ({dir: choice}) => (<DirectionProvider dir={choice}>
  <div dir={choice}><ToggleGroup type="single" defaultValue="one" variant="outline" aria-label="Page">
    <ToggleGroupItem value="one">1</ToggleGroupItem><ToggleGroupItem value="two">2</ToggleGroupItem><ToggleGroupItem value="three">3</ToggleGroupItem>
  </ToggleGroup></div>
</DirectionProvider>),
code: ({dir: choice}) => `<DirectionProvider dir="${choice}">
  <div dir="${choice}"><ToggleGroup type="single" defaultValue="one" variant="outline" aria-label="Page">
    <ToggleGroupItem value="one">1</ToggleGroupItem><ToggleGroupItem value="two">2</ToggleGroupItem><ToggleGroupItem value="three">3</ToggleGroupItem>
  </ToggleGroup></div>
</DirectionProvider>`
}),
"drawer": playground({choices:{direction:["bottom","right","left","top"]}, imports: "Drawer, DrawerTrigger, Button, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose",
render: ({direction: choice}) => (<Drawer direction={choice}>
  <DrawerTrigger asChild><Button variant="outline">Review order</Button></DrawerTrigger>
  <DrawerContent>
    <DrawerHeader><DrawerTitle>Your order</DrawerTitle><DrawerDescription>Two prints, ready for pickup.</DrawerDescription></DrawerHeader>
    <DrawerFooter><DrawerClose asChild><Button>Done</Button></DrawerClose></DrawerFooter>
  </DrawerContent>
</Drawer>),
code: ({direction: choice}) => `<Drawer direction="${choice}">
  <DrawerTrigger asChild><Button variant="outline">Review order</Button></DrawerTrigger>
  <DrawerContent>
    <DrawerHeader><DrawerTitle>Your order</DrawerTitle><DrawerDescription>Two prints, ready for pickup.</DrawerDescription></DrawerHeader>
    <DrawerFooter><DrawerClose asChild><Button>Done</Button></DrawerClose></DrawerFooter>
  </DrawerContent>
</Drawer>`
}),
"empty": playground({choices:{media:["icon","default"]}, imports: "Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent, Button",
render: ({media: choice}) => (<Empty>
  <EmptyHeader>
    <EmptyMedia variant={choice} aria-hidden="true">+</EmptyMedia>
    <EmptyTitle>No saved views</EmptyTitle>
    <EmptyDescription>Save a filter to find it here.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button asChild variant="outline"><a href="#components">Browse filters</a></Button></EmptyContent>
</Empty>),
code: ({media: choice}) => `<Empty>
  <EmptyHeader>
    <EmptyMedia variant="${choice}" aria-hidden="true">+</EmptyMedia>
    <EmptyTitle>No saved views</EmptyTitle>
    <EmptyDescription>Save a filter to find it here.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button asChild variant="outline"><a href="#components">Browse filters</a></Button></EmptyContent>
</Empty>`
}),
"hover-card": playground({choices:{side:["top","bottom","right","left"]}, imports: "HoverCard, HoverCardTrigger, Button, HoverCardContent",
render: ({side: choice}) => (<HoverCard>
  <HoverCardTrigger asChild><Button asChild variant="link"><a href="/docs/components">Skyloom UI</a></Button></HoverCardTrigger>
  <HoverCardContent side={choice}>Browse the component library and try different variants.</HoverCardContent>
</HoverCard>),
code: ({side: choice}) => `<HoverCard>
  <HoverCardTrigger asChild><Button asChild variant="link"><a href="/docs/components">Skyloom UI</a></Button></HoverCardTrigger>
  <HoverCardContent side="${choice}">Browse the component library and try different variants.</HoverCardContent>
</HoverCard>`
}),
"input-otp": playground({choices:{length:["4","6"]}, imports: "InputOTP, InputOTPGroup, InputOTPSlot",
render: ({length: choice}) => (<InputOTP maxLength={Number(choice)} aria-label="Verification code" autoComplete="one-time-code">
  <InputOTPGroup>
    {Array.from({length: Number(choice)}, (_, index) => <InputOTPSlot key={index} index={index} />)}
  </InputOTPGroup>
</InputOTP>),
code: ({length: choice}) => `<InputOTP maxLength={${choice}} aria-label="Verification code" autoComplete="one-time-code">
  <InputOTPGroup>
    {Array.from({length: ${choice}}, (_, index) => <InputOTPSlot key={index} index={index} />)}
  </InputOTPGroup>
</InputOTP>`
}),
"label": playground({choices:{required:["true","false"]}, imports: "Label, Input",
setup: () => `const id = useId();`,
render: ({required: choice}) => (<LabelExample key={choice} choice={choice}/>),
code: ({required: choice}) => `<div className="grid gap-control">
  <Label htmlFor={id}>Team name{${choice} && " *"}</Label>
  <Input id={id} required={${choice}} placeholder="Studio" />
</div>`
}),
"marker": playground({choices:{variant:["separator","border","default"]}, imports: "Marker, MarkerContent",
render: ({variant: choice}) => (<Marker variant={choice}><MarkerContent>Yesterday</MarkerContent></Marker>),
code: ({variant: choice}) => `<Marker variant="${choice}"><MarkerContent>Yesterday</MarkerContent></Marker>`
}),
"menubar": playground({choices:{disabled:["false","true"]}, imports: "Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarCheckboxItem",
setup: () => `const [enabled, setEnabled] = useState<string[]>([]);`,
render: ({disabled: choice}) => (<MenubarExample key={choice} choice={choice}/>),
code: ({disabled: choice}) => `<Menubar>
  {["File", "View"].map(menu => <MenubarMenu key={menu}>
    <MenubarTrigger>{menu}</MenubarTrigger>
    <MenubarContent>
      <MenubarCheckboxItem disabled={${choice}} checked={enabled.includes(menu)} onCheckedChange={on => setEnabled(on ? [...enabled, menu] : enabled.filter(value => value !== menu))}>
        {menu === "File" ? "Auto save" : "Show guides"}
      </MenubarCheckboxItem>
    </MenubarContent>
  </MenubarMenu>)}
</Menubar>`
}),
"message-scroller": playground({choices:{direction:["end","start"]}, imports: "MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton",
render: ({direction: choice}) => (<MessageScrollerProvider>
  <MessageScroller className="h-preview">
    <MessageScrollerViewport className="sky-focus" tabIndex={0} aria-label="Run history">
      <MessageScrollerContent>
        {Array.from({length: 12}, (_, index) => <MessageScrollerItem key={index} messageId={String(index)}>Build {index + 1} completed</MessageScrollerItem>)}
      </MessageScrollerContent>
    </MessageScrollerViewport>
    <MessageScrollerButton direction={choice} />
  </MessageScroller>
</MessageScrollerProvider>),
code: ({direction: choice}) => `<MessageScrollerProvider>
  <MessageScroller className="h-preview">
    <MessageScrollerViewport className="sky-focus" tabIndex={0} aria-label="Run history">
      <MessageScrollerContent>
        {Array.from({length: 12}, (_, index) => <MessageScrollerItem key={index} messageId={String(index)}>Build {index + 1} completed</MessageScrollerItem>)}
      </MessageScrollerContent>
    </MessageScrollerViewport>
    <MessageScrollerButton direction="${choice}" />
  </MessageScroller>
</MessageScrollerProvider>`
}),
"navigation-menu": playground({choices:{viewport:["false","true"]}, imports: "NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink",
render: ({viewport: choice}) => (<NavigationMenu viewport={choice === "true"}>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Explore</NavigationMenuTrigger>
      <NavigationMenuContent><NavigationMenuLink href="#tokens">Design tokens</NavigationMenuLink></NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem><NavigationMenuLink href="/analytics">Analytics</NavigationMenuLink></NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>),
code: ({viewport: choice}) => `<NavigationMenu viewport={${choice}}>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Explore</NavigationMenuTrigger>
      <NavigationMenuContent><NavigationMenuLink href="#tokens">Design tokens</NavigationMenuLink></NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem><NavigationMenuLink href="/analytics">Analytics</NavigationMenuLink></NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`
}),
"questionnaire": playground({choices:{shortcuts:["letters","numbers"]}, imports: "Questionnaire, QuestionnaireProgress, QuestionnaireItem, QuestionnaireTitle, QuestionnaireChoices, QuestionnaireChoice, QuestionnaireError, QuestionnaireActions, QuestionnaireNext, QuestionnairePrevious, QuestionnaireSubmit",
setup: () => `const [answer, setAnswer] = useState("");`,
render: ({shortcuts: choice}) => (<QuestionnaireExample key={choice} choice={choice}/>),
code: ({shortcuts: choice}) => `<Questionnaire shortcuts="${choice}" onSubmit={event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setAnswer([data.get("format"), data.get("frequency")].join(" · "));
  }}>
  <QuestionnaireProgress />
  <QuestionnaireItem name="format" required>
    <QuestionnaireTitle>Choose a report format</QuestionnaireTitle>
    <QuestionnaireChoices>
      <QuestionnaireChoice value="PDF">PDF</QuestionnaireChoice>
      <QuestionnaireChoice value="CSV">CSV</QuestionnaireChoice>
    </QuestionnaireChoices>
    <QuestionnaireError />
    <QuestionnaireActions><QuestionnaireNext>Continue</QuestionnaireNext></QuestionnaireActions>
  </QuestionnaireItem>
  <QuestionnaireItem name="frequency" required>
    <QuestionnaireTitle>How often?</QuestionnaireTitle>
    <QuestionnaireChoices>
      <QuestionnaireChoice value="Daily">Daily</QuestionnaireChoice>
      <QuestionnaireChoice value="Weekly">Weekly</QuestionnaireChoice>
    </QuestionnaireChoices>
    <QuestionnaireError />
    <QuestionnaireActions><QuestionnairePrevious>Back</QuestionnairePrevious><QuestionnaireSubmit>Save</QuestionnaireSubmit></QuestionnaireActions>
  </QuestionnaireItem>
  <output>{answer}</output>
</Questionnaire>`
}),
"resizable": playground({choices:{orientation:["horizontal","vertical"]}, imports: "ResizablePanelGroup, ResizablePanel, ResizableHandle",
render: ({orientation: choice}) => (<div className="h-preview rounded-md border">
  <ResizablePanelGroup orientation={choice}>
    <ResizablePanel defaultSize="40%" minSize="20%"><div className="grid h-full place-items-center">Files</div></ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel minSize="20%"><div className="grid h-full place-items-center">Editor</div></ResizablePanel>
  </ResizablePanelGroup>
</div>),
code: ({orientation: choice}) => `<div className="h-preview rounded-md border">
  <ResizablePanelGroup orientation="${choice}">
    <ResizablePanel defaultSize="40%" minSize="20%"><div className="grid h-full place-items-center">Files</div></ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel minSize="20%"><div className="grid h-full place-items-center">Editor</div></ResizablePanel>
  </ResizablePanelGroup>
</div>`
}),
"scroll-area": playground({choices:{type:["auto","always","hover","scroll"]}, imports: "ScrollArea",
render: ({type: choice}) => (<ScrollArea type={choice} className="h-preview rounded-md border">
  <ul className="grid gap-stack p-inline">{Array.from({length: 15}, (_, index) => <li key={index}>Version 1.{index}</li>)}</ul>
</ScrollArea>),
code: ({type: choice}) => `<ScrollArea type="${choice}" className="h-preview rounded-md border">
  <ul className="grid gap-stack p-inline">{Array.from({length: 15}, (_, index) => <li key={index}>Version 1.{index}</li>)}</ul>
</ScrollArea>`
}),
"toast": playground({choices:{tone:["success","info","warning","error"]}, imports: "Button, Toaster, toast",
setup: () => `const id = useId();`,
render: ({tone: choice}) => (<ToastExample key={choice} choice={choice}/>),
code: ({tone: choice}) => `<>
  <Button variant="outline" onClick={() => toast.${choice}("Export update", { toasterId: id, description: "Check the activity log for details." })}>Show notification</Button>
  <Toaster id={id} closeButton />
</>`
}),
"toggle-group": playground({choices:{variant:["outline","default","soft"]}, imports: "ToggleGroup, ToggleGroupItem",
render: ({variant: choice}) => (<ToggleGroup type="multiple" variant={choice} aria-label="Text styles" defaultValue={["bold"]}>
  <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
  <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
</ToggleGroup>),
code: ({variant: choice}) => `<ToggleGroup type="multiple" variant="${choice}" aria-label="Text styles" defaultValue={["bold"]}>
  <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
  <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
</ToggleGroup>`
}),
"typography": playground({choices:{tone:["text-muted-foreground","text-foreground","text-primary"]}, imports: "Typography, TypographyH2, TypographyP, TypographyInlineCode, TypographyMuted",
render: ({tone: choice}) => (<Typography>
  <TypographyH2>Design tokens</TypographyH2>
  <TypographyP>Use <TypographyInlineCode>bg-card</TypographyInlineCode> for surfaces.</TypographyP>
  <TypographyMuted className={choice}>Applies to all themes.</TypographyMuted>
</Typography>),
code: ({tone: choice}) => `<Typography>
  <TypographyH2>Design tokens</TypographyH2>
  <TypographyP>Use <TypographyInlineCode>bg-card</TypographyInlineCode> for surfaces.</TypographyP>
  <TypographyMuted className="${choice}">Applies to all themes.</TypographyMuted>
</Typography>`
}),
"chain-of-thought": playground({choices:{status:["running","complete","error"]}, imports: "ChainOfThought, ChainOfThoughtHeader, ChainOfThoughtContent, ChainOfThoughtStep",
render: ({status: choice}) => (<ChainOfThought defaultOpen>
  <ChainOfThoughtHeader>Research activity</ChainOfThoughtHeader>
  <ChainOfThoughtContent>
    <ChainOfThoughtStep title="Search the library" status="complete">Found three related guides.</ChainOfThoughtStep>
    <ChainOfThoughtStep title="Compare examples" status={choice} />
  </ChainOfThoughtContent>
</ChainOfThought>),
code: ({status: choice}) => `<ChainOfThought defaultOpen>
  <ChainOfThoughtHeader>Research activity</ChainOfThoughtHeader>
  <ChainOfThoughtContent>
    <ChainOfThoughtStep title="Search the library" status="complete">Found three related guides.</ChainOfThoughtStep>
    <ChainOfThoughtStep title="Compare examples" status="${choice}" />
  </ChainOfThoughtContent>
</ChainOfThought>`
}),
"chat": playground({choices:{variant:["bubble","plain","outline","soft"]}, imports: "Chat, MessageScrollerItem, Message, MessageContent, PromptInput",
setup: () => `const [input, setInput] = useState("");
const [messages, setMessages] = useState(["Try a local echo."]);`,
render: ({variant: choice}) => (<ChatExample key={choice} choice={choice}/>),
code: ({variant: choice}) => `<div className="grid gap-stack">
  <Chat className="h-preview">
    {messages.map((text, index) => <MessageScrollerItem key={index} messageId={String(index)}>
      <Message from={index % 2 ? "user" : "assistant"} variant="${choice}"><MessageContent>{text}</MessageContent></Message>
    </MessageScrollerItem>)}
  </Chat>
  <PromptInput label="Local chat" value={input} onValueChange={setInput} onSubmit={text => {
    setMessages(current => [...current, text, "Echo: " + text]);
    setInput("");
  }} />
</div>`
}),
"checkpoint": playground({choices:{disabled:["false","true"]}, imports: "Checkpoint",
setup: () => `const [saved, setSaved] = useState(false);`,
render: ({disabled: choice}) => (<CheckpointExample key={choice} choice={choice}/>),
code: ({disabled: choice}) => `<Checkpoint label={saved ? "Restored" : "Restore"} disabled={${choice} || saved} onRestore={() => setSaved(true)}>Draft v2</Checkpoint>`
}),
"file-tree": playground({choices:{expanded:["true","false"]}, imports: "FileTree",
setup: () => `const [file, setFile] = useState("src/app.tsx");`,
render: ({expanded: choice}) => (<FileTreeExample key={choice} choice={choice}/>),
code: ({expanded: choice}) => `<FileTree defaultExpanded={${choice}} selected={file} onSelect={setFile} files={[
  { type: "folder", name: "src", path: "src", children: [
    { type: "file", name: "app.tsx", path: "src/app.tsx" },
    { type: "file", name: "styles.css", path: "src/styles.css" }
  ] },
  { type: "file", name: "README.md", path: "README.md" }
]} />`
}),
"inline-citation": playground({choices:{label:["Reference","Guide"]}, imports: "InlineCitation",
render: ({label: choice}) => (<p>Buttons support multiple sizes and styles. <InlineCitation source={{ url: "/docs/components/button", title: "Button variants", description: "Compare sizes, shapes and styles." }}>{choice}</InlineCitation></p>),
code: ({label: choice}) => `<p>Buttons support multiple sizes and styles. <InlineCitation source={{ url: "/docs/components/button", title: "Button variants", description: "Compare sizes, shapes and styles." }}>${choice}</InlineCitation></p>`
}),
"model-selector": playground({choices:{variant:["outline","soft"]}, imports: "ModelSelector",
render: ({variant: choice}) => (<ModelSelector label="Choose model" variant={choice} defaultValue="fast"
  options={[{value:"fast", label:"Fast"}, {value:"deep", label:"Research"}]}
  effort={{label: "Effort", defaultValue:"medium", options:[{value:"low",label:"Low"}, {value:"medium",label:"Medium"}, {value:"high",label:"High"}]}} />),
code: ({variant: choice}) => `<ModelSelector label="Choose model" variant="${choice}" defaultValue="fast"
  options={[{value:"fast", label:"Fast"}, {value:"deep", label:"Research"}]}
  effort={{label: "Effort", defaultValue:"medium", options:[{value:"low",label:"Low"}, {value:"medium",label:"Medium"}, {value:"high",label:"High"}]}} />`
}),
"plan": playground({choices:{status:["running","complete","pending","error"]}, imports: "Plan",
render: ({status: choice}) => (<Plan title="Publish report" steps={[
  { id: "draft", title: "Draft", status: "complete", description: "Wrote the summary." },
  { id: "review", title: "Review", status: choice, description: "Check references." }
]} />),
code: ({status: choice}) => `<Plan title="Publish report" steps={[
  { id: "draft", title: "Draft", status: "complete", description: "Wrote the summary." },
  { id: "review", title: "Review", status: "${choice}", description: "Check references." }
]} />`
}),
"queue": playground({choices:{status:["pending","running","complete","error"]}, imports: "Queue",
setup: () => `const [removed, setRemoved] = useState<string[]>([]);`,
render: ({status: choice}) => (<QueueExample key={choice} choice={choice}/>),
code: ({status: choice}) => `<Queue onRemove={id => setRemoved(current => [...current, id])} items={([
  {id:"search", title:"Find examples", status:"complete"},
  {id:"save", title:"Save report", status:"${choice}"}
] as const).filter(item => !removed.includes(item.id))} />`
}),
"stack-trace": playground({choices:{error:["TypeError","RangeError"]}, imports: "StackTrace",
setup: () => `const [file, setFile] = useState("");`,
render: ({error: choice}) => (<StackTraceExample key={choice} choice={choice}/>),
code: ({error: choice}) => `<div className="grid gap-control">
  <StackTrace error="${choice} · Invalid record" onFrameSelect={frame => setFile(frame.file)} frames={[
    {id:"1", functionName:"validate", file:"schema.ts", line:7, column:2},
    {id:"2", functionName:"load", file:"app.ts", line:23, column:4}
  ]} />
  <output>{file}</output>
</div>`
}),
"subagent": playground({choices:{status:["running","complete","pending","error"]}, imports: "Subagent, Task",
render: ({status: choice}) => (<Subagent title="Accessibility reviewer" status={choice} defaultOpen>
  <Task title="Inspect inputs" status="complete">All inputs have labels.</Task>
</Subagent>),
code: ({status: choice}) => `<Subagent title="Accessibility reviewer" status="${choice}" defaultOpen>
  <Task title="Inspect inputs" status="complete">All inputs have labels.</Task>
</Subagent>`
}),
"suggestion": playground({choices:{variant:["outline","soft","ghost"]}, imports: "Suggestion, Input",
setup: () => `const [draft, setDraft] = useState("");`,
render: ({variant: choice}) => (<SuggestionExample key={choice} choice={choice}/>),
code: ({variant: choice}) => `<div className="grid justify-items-start gap-stack">
  <Suggestion variant="${choice}" onSelect={setDraft}>Summarize changes</Suggestion>
  <Input aria-label="Suggested draft" value={draft} onChange={event => setDraft(event.target.value)} />
</div>`
}),
"task": playground({choices:{status:["running","complete","pending","error"]}, imports: "Task",
render: ({status: choice}) => (<Task title="Review links" status={choice}>Inspect the links in the release notes.</Task>),
code: ({status: choice}) => `<Task title="Review links" status="${choice}">Inspect the links in the release notes.</Task>`
}),
"test-results": playground({choices:{status:["failed","passed","running","skipped"]}, imports: "TestResults",
setup: () => `const errors: Record<string, string> = {failed: "Expected an empty value."};`,
render: ({status: choice}) => (<TestResultsExample key={choice} choice={choice}/>),
code: ({status: choice}) => `<TestResults suites={[{ id: "forms", name: "Form tests", tests: [
  {id:"submit", name:"Submit", status:"passed", durationMs:14},
  {id:"reset", name:"Reset fields", status:"${choice}", error: errors["${choice}"]}
]}]} />`
})
};
