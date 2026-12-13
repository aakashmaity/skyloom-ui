# Skyloom component audit

Reviewed 13 December 2026. The Skyloom reference covers the 66 requested [components](https://ui.shadcn.com/docs/components) and 21 [AI Elements](https://ui.shadcn.com/docs/ai-elements). Each entry below links to its upstream reference and identifies the corresponding package export. In the local documentation app, use `/docs/components` or `/docs/ai-elements` to open the live examples.

## Visual baseline

Skyloom uses [Phosphor Core](https://github.com/phosphor-icons/core) for interface icons, including the AI Elements and documentation. The [icon plan](./phosphor-icon-plan.md) describes the weight aliases, sizes and package imports. The glyph contours differ from the reference. On muted surfaces, Skyloom uses a separate foreground token to keep normal text at or above the tested 4.5 to 1 contrast threshold.

The baseline is the neutral light and dark documentation site with Geist and Geist Mono. We compared the [site stylesheet](https://github.com/shadcn-ui/ui/blob/main/apps/v4/app/globals.css), the [theming guide](https://ui.shadcn.com/docs/theming), the Base UI examples and the Radix Nova component registry. The live site and generated presets can differ. For example, the site uses a black primary in light mode and a nearly white primary in dark mode.

| Reference | Default measurements on the docs site | Skyloom implementation |
| --- | --- | --- |
| [Button](https://ui.shadcn.com/docs/components/base/button) | 32px high, 14px medium text on a 20px line, 10px horizontal padding, 6px gap, 10px corner radius | Field height, label, action padding, tight gap and control radius |
| [Input](https://ui.shadcn.com/docs/components/base/input) | 32px high, 10px horizontal padding, 4px vertical padding and a 1px border | Same sizing as Button, with mobile text sizing and a focus ring |
| [Card](https://ui.shadcn.com/docs/components/base/card) | 14px corner radius and 16px spacing, with header actions in a second column | Surface radius, size-dependent card spacing and footer treatment |
| [Plan](https://ui.shadcn.com/docs/ai-elements/base/plan) | 14px trace text, 16px icons, 8px gaps, indented steps and a completion count | Trace compositions for activity rows, errors and nested plans |
| Documentation links | 30px rows, 12.8px medium text, 8px padding and 8px corners | Active section, compact links and a mobile page selector |

Run `node scripts/research-shadcn.mjs` to refresh the ignored research cache. It reads the official registry and pattern examples without modifying published source. Data Table, Date Picker, Toast and Typography use recipes or integrations. The package includes the [upstream MIT notice](../packages/sky-ui/THIRD_PARTY_NOTICES.md).

## Scope and differences

- Skyloom uses Radix for most interactive components. The composable Combobox uses Base UI. The native checkbox keeps the existing form API. Managed tables, charts, calendars and app-owned state keep their Skyloom interfaces.
- The default palette is neutral. Sage, ocean, violet, sepia, compact density, custom font profiles and extra visual variants remain selectable. Light gray text on muted backgrounds uses a darker foreground to meet the repository's contrast check.
- The reference preserves the Skyloom brand and uses original examples. Copyable snippets import the package. A shared component name does not guarantee matching markup, every upstream prop or pixel equality for different content.
- AI Elements are UI compositions. Connect the components to application data, tools, uploads, authorization and persistence. Public progress summaries can be passed to Reasoning. Tool and terminal output is rendered as text.

## Core components

| Documentation | Skyloom export | Usage and implementation |
| --- | --- | --- |
| [Accordion](https://ui.shadcn.com/docs/components/accordion) | `Accordion` | Give each item a stable value. Set type to single with collapsible to let people close the last section. |
| [Alert](https://ui.shadcn.com/docs/components/alert) | `Alert` | Use a title and description for persistent feedback. Put optional controls in AlertAction and reserve urgent announcements for errors. |
| [Alert Dialog](https://ui.shadcn.com/docs/components/alert-dialog) | `AlertDialog` | Add a title, a description of the consequence and an explicit cancel button. Keep the dialog open with controlled state during asynchronous work. |
| [Aspect Ratio](https://ui.shadcn.com/docs/components/aspect-ratio) | `AspectRatio` | Set ratio to width divided by height. Size the child to fill the frame and choose an object fit for cropping. |
| [Attachment](https://ui.shadcn.com/docs/components/attachment) | `Attachment` | Use name, status and onRemove for a file chip. Compose AttachmentMedia, AttachmentContent and AttachmentActions for custom previews. |
| [Avatar](https://ui.shadcn.com/docs/components/avatar) | `Avatar` | Combine AvatarImage with a short AvatarFallback. Use AvatarGroupCount for people beyond the visible group. |
| [Badge](https://ui.shadcn.com/docs/components/badge) | `Badge` | Choose a status variant and keep the label meaningful without color. Use asChild to style a link. |
| [Breadcrumb](https://ui.shadcn.com/docs/components/breadcrumb) | `Breadcrumb` | Use BreadcrumbPage for the current page and BreadcrumbEllipsis for omitted levels. Provide a descriptive label for a disclosure. |
| [Bubble](https://ui.shadcn.com/docs/components/bubble) | `Bubble` | Put related messages in BubbleGroup. Use align to place the bubble and BubbleContent for the actual text or link. |
| [Button](https://ui.shadcn.com/docs/components/button) | `Button` | Use type="submit" for form submission. Give icon-only actions an accessible name and use asChild to style navigation links. |
| [Button Group](https://ui.shadcn.com/docs/components/button-group) | `ButtonGroup` | Group related actions with a descriptive label. Use ButtonGroupSeparator between sections and ButtonGroupText for static labels. |
| [Calendar](https://ui.shadcn.com/docs/components/calendar) | `Calendar` | Set mode to single, multiple or range and pair selected with onSelect. Supply a locale and explicit month when server and browser defaults differ. |
| [Card](https://ui.shadcn.com/docs/components/card) | `Card` | Compose CardHeader, CardTitle, CardDescription, CardAction, CardContent and CardFooter. Keep the title at the appropriate heading level. |
| [Carousel](https://ui.shadcn.com/docs/components/carousel) | `Carousel` | Wrap each slide in CarouselItem inside CarouselContent. Keep space for the buttons and use setApi for external controls. |
| [Chart](https://ui.shadcn.com/docs/components/chart) | `ChartContainer` | Pass data and series to CartesianChart or use ChartContainer with config around a Recharts chart. Pair color with labels or a data table. |
| [Checkbox](https://ui.shadcn.com/docs/components/checkbox) | `Checkbox` | Associate a label through htmlFor and id. The native input exposes checked, onChange, name and form validation. |
| [Code Block](https://ui.shadcn.com/docs/components/code-block) | `CodeBlock` | Pass a code string or tabs for a ready-made viewer. Use CodeBlockHeader, CodeBlockContent and CodeBlockCopyButton for custom layouts. |
| [Collapsible](https://ui.shadcn.com/docs/components/collapsible) | `Collapsible` | Pair a trigger with content under the same root. Use defaultOpen for initial state or open and onOpenChange for synchronized disclosures. |
| [Combobox](https://ui.shadcn.com/docs/components/combobox) | `Combobox` | Use options and label for a searchable single choice. Use items with ComboboxInput, ComboboxContent and ComboboxList for the Base UI composition. |
| [Command](https://ui.shadcn.com/docs/components/command) | `Command` | Group searchable actions in CommandList. Provide a useful CommandEmpty fallback and handle onSelect to run each action. |
| [Context Menu](https://ui.shadcn.com/docs/components/context-menu) | `ContextMenu` | Make the trigger focusable for keyboard access. Provide another visible route to important actions for touch users. |
| [Data Table](https://ui.shadcn.com/docs/components/data-table) | `DataTable` | Supply columns and stable row identifiers. Keep filtering, sorting and pagination consistent with the source of your data. |
| [Date Picker](https://ui.shadcn.com/docs/components/date-picker) | `DatePicker` | Use value and onValueChange for controlled dates. A name submits the selected local date in YYYY-MM-DD format. |
| [Dialog](https://ui.shadcn.com/docs/components/dialog) | `Dialog` | Include a title and description inside DialogContent. Use a controlled open state to close after a successful action. |
| [Direction](https://ui.shadcn.com/docs/components/direction) | `DirectionProvider` | Provide the logical direction through DirectionProvider and set dir on the DOM container so text and controls agree. |
| [Drawer](https://ui.shadcn.com/docs/components/drawer) | `Drawer` | Choose a direction and include a title and a reachable close action. The panel supports pointer dragging. |
| [Dropdown Menu](https://ui.shadcn.com/docs/components/dropdown-menu) | `DropdownMenu` | Use checkbox items for independent settings, a radio group for one choice and submenus for secondary actions. |
| [Empty](https://ui.shadcn.com/docs/components/empty) | `Empty` | Explain why there is no content and place a next action in EmptyContent. EmptyState is also available for a compact layout. |
| [Field](https://ui.shadcn.com/docs/components/field) | `Field` | Use FieldGroup to space fields and FieldSet to group related choices. Connect errors and descriptions to the input using aria-describedby. |
| [Hover Card](https://ui.shadcn.com/docs/components/hover-card) | `HoverCard` | Use a real link as the trigger. Put only supplemental information in the preview so touch users can still reach the destination. |
| [Input](https://ui.shadcn.com/docs/components/input) | `Input` | Choose a field variant and connect a visible label. Set aria-invalid and reference the error message when validation fails. |
| [Input Group](https://ui.shadcn.com/docs/components/input-group) | `InputGroup` | Combine InputGroupInput or InputGroupTextarea with addons. Give each interactive addon its own accessible name. |
| [Input OTP](https://ui.shadcn.com/docs/components/input-otp) | `InputOTP` | Match maxLength to the number of indexed slots. Set autoComplete to one-time-code and validate the full code on submission. |
| [Item](https://ui.shadcn.com/docs/components/item) | `Item` | Compose media, title, description and actions. Keep sibling actions outside a linked title to avoid nested interactive elements. |
| [Kbd](https://ui.shadcn.com/docs/components/kbd) | `Kbd` | Use KbdGroup for a chord and one Kbd per key. Register the actual keyboard handler in the application. |
| [Label](https://ui.shadcn.com/docs/components/label) | `Label` | Pair htmlFor with a unique input id. useId keeps repeated forms and server-rendered labels associated correctly. |
| [Marker](https://ui.shadcn.com/docs/components/marker) | `Marker` | Place a separator or border between related groups of messages. MarkerIcon and MarkerContent can combine an icon with a timestamp. |
| [Menubar](https://ui.shadcn.com/docs/components/menubar) | `Menubar` | Use one MenubarMenu per trigger. Group related commands and expose state through checkbox or radio items. |
| [Message](https://ui.shadcn.com/docs/components/message) | `Message` | Set from to user, assistant or system for a styled message. Compose MessageHeader, MessageContent, MessageFooter and MessageActions for richer rows. |
| [Message Scroller](https://ui.shadcn.com/docs/components/message-scroller) | `MessageScroller` | Keep the viewport and controls under one provider. Give items stable messageId values and mark relevant scroll anchors. |
| [Native Select](https://ui.shadcn.com/docs/components/native-select) | `NativeSelect` | Give the select a name to submit its value. Use NativeSelectOption and NativeSelectOptGroup to structure browser-native choices. |
| [Navigation Menu](https://ui.shadcn.com/docs/components/navigation-menu) | `NavigationMenu` | Use links for destinations and triggers for expandable groups. Disable the shared viewport to position content by its trigger. |
| [Pagination](https://ui.shadcn.com/docs/components/pagination) | `Pagination` | Use page and the change callback for a managed pager or compose PaginationContent and PaginationLink for navigable URLs. |
| [Popover](https://ui.shadcn.com/docs/components/popover) | `Popover` | Keep a visible trigger and give interactive content a clear title. Use PopoverAnchor when the panel should follow a separate element. |
| [Progress](https://ui.shadcn.com/docs/components/progress) | `Progress` | Give the bar an accessible name. Reflect actual completion and use a spinner when the total is unknown. |
| [Questionnaire](https://ui.shadcn.com/docs/components/questionnaire) | `Questionnaire` | Assign a unique name to each item. Read FormData on submit and use the previous and next controls to move between steps. |
| [Radio Group](https://ui.shadcn.com/docs/components/radio-group) | `RadioGroup` | Provide a group label and a unique value for every item. Use a name when the selection belongs to a form. |
| [Resizable](https://ui.shadcn.com/docs/components/resizable) | `ResizablePanelGroup` | Give the group a definite size, especially for vertical splits. Set minimum panel sizes and place a handle between adjacent panels. |
| [Scroll Area](https://ui.shadcn.com/docs/components/scroll-area) | `ScrollArea` | Constrain the viewport height for vertical scrolling. Add a horizontal ScrollBar when wide content must remain readable. |
| [Select](https://ui.shadcn.com/docs/components/select) | `Select` | Place options inside SelectContent and use a stable value for each item. Use SelectLabel and SelectSeparator to group related choices. |
| [Separator](https://ui.shadcn.com/docs/components/separator) | `Separator` | Use a vertical orientation between inline groups. Keep decorative dividers out of the accessibility tree. |
| [Sheet](https://ui.shadcn.com/docs/components/sheet) | `Sheet` | Choose a side and include SheetTitle and SheetDescription. When hiding the default close button, include another SheetClose. |
| [Sidebar](https://ui.shadcn.com/docs/components/sidebar) | `Sidebar` | Wrap composed navigation in SidebarProvider and add a SidebarTrigger. The items prop keeps the compact data-driven version available. |
| [Skeleton](https://ui.shadcn.com/docs/components/skeleton) | `Skeleton` | Match the final content dimensions to reduce layout shifts. Mark the loading region busy until the content arrives. |
| [Slider](https://ui.shadcn.com/docs/components/slider) | `Slider` | Use min, max and step to define a valid range. Label the control and show the current value in the correct units. |
| [Spinner](https://ui.shadcn.com/docs/components/spinner) | `Spinner` | Provide loading text alongside long-running actions. Disable repeated submission while an operation is pending. |
| [Switch](https://ui.shadcn.com/docs/components/switch) | `Switch` | Use checked and onCheckedChange for an immediate setting. Keep the label consistent when the state changes. |
| [Table](https://ui.shadcn.com/docs/components/table) | `Table` | Use TableCaption to identify the data. Mark row and column headers with the appropriate scope. |
| [Tabs](https://ui.shadcn.com/docs/components/tabs) | `Tabs` | Match the value on each trigger to its content. Give the tab list an accessible name and use the line variant for compact navigation. |
| [Textarea](https://ui.shadcn.com/docs/components/textarea) | `Textarea` | Use rows and a visible label to describe a multiline response. Connect helper text and validation errors through aria-describedby. |
| [Toast](https://ui.shadcn.com/docs/components/toast) | `Toaster` | Mount one Toaster near the application root. Call toast.success or toast.error after actions and use an id to target a specific stack. |
| [Toggle](https://ui.shadcn.com/docs/components/toggle) | `Toggle` | Use pressed and onPressedChange to synchronize an editing mode. Keep the action label stable in both states. |
| [Toggle Group](https://ui.shadcn.com/docs/components/toggle-group) | `ToggleGroup` | Use type single for mutually exclusive modes or multiple for independent formats. Pair each item with a stable value. |
| [Tooltip](https://ui.shadcn.com/docs/components/tooltip) | `Tooltip` | Wrap related tooltips in TooltipProvider. Give the trigger an accessible label even when the tooltip is closed. |
| [Trace](https://ui.shadcn.com/docs/components/trace) | `Trace` | Use TraceStep for status and expandable detail or compose TraceLine, TraceIcon, TraceTitle and TraceDescription for a custom timeline. |
| [Typography](https://ui.shadcn.com/docs/components/typography) | `Typography` | Combine semantic heading, paragraph, quote, code and list elements. Choose heading levels by document structure. |

## AI Elements

| Documentation | Skyloom export | Usage and implementation |
| --- | --- | --- |
| [Chain of Thought](https://ui.shadcn.com/docs/ai-elements/base/chain-of-thought) | `ChainOfThought` | Present application-provided activity summaries and tool events. Keep private model reasoning out of the transcript. |
| [Chat](https://ui.shadcn.com/docs/ai-elements/base/chat) | `Chat` | Place stable MessageScrollerItem rows inside Chat and a PromptInput below it. Connect submission, streaming and cancellation to your application. |
| [Checkpoint](https://ui.shadcn.com/docs/ai-elements/base/checkpoint) | `Checkpoint` | Associate each checkpoint with a saved revision. Handle onRestore in the application and disable the action while a restore is pending. |
| [Confirmation](https://ui.shadcn.com/docs/ai-elements/base/confirmation) | `Confirmation` | Send the decision to your approval handler and reflect the returned state. Validate the action and permissions on the server. |
| [Context](https://ui.shadcn.com/docs/ai-elements/base/context) | `Context` | Pass usage and the active model’s capacity. A missing or invalid limit displays an unknown total instead of a misleading percentage. |
| [File Tree](https://ui.shadcn.com/docs/ai-elements/base/file-tree) | `FileTree` | Use unique paths for files and folders. Pair selected with onSelect to synchronize the tree and editor. |
| [Inline Citation](https://ui.shadcn.com/docs/ai-elements/base/inline-citation) | `InlineCitation` | Supply a title, an HTTP or HTTPS URL and an optional preview description. Invalid destinations render as plain text. |
| [Message](https://ui.shadcn.com/docs/ai-elements/base/message) | `Message` | Group text, metadata and message actions together. Render user and assistant messages with explicit roles and stable identifiers. |
| [Model Selector](https://ui.shadcn.com/docs/ai-elements/base/model-selector) | `ModelSelector` | Supply the available models as options. Add an effort configuration when the selected provider supports effort settings. |
| [Plan](https://ui.shadcn.com/docs/ai-elements/base/plan) | `Plan` | Give each step a stable id, status and description. The progress count follows completed steps as data changes. |
| [Prompt Input](https://ui.shadcn.com/docs/ai-elements/base/prompt-input) | `PromptInput` | Connect value and onValueChange to draft state. Handle onSubmit and onStop, and use the tools slot for model or upload actions. |
| [Queue](https://ui.shadcn.com/docs/ai-elements/base/queue) | `Queue` | Update the items array when onRemove fires. Completed work is grouped separately from pending, running and failed work. |
| [Reasoning](https://ui.shadcn.com/docs/ai-elements/base/reasoning) | `Reasoning` | Display a public explanation or progress summary supplied by your application. Keep streamed content in state while a disclosure is closed. |
| [Sources](https://ui.shadcn.com/docs/ai-elements/base/sources) | `Sources` | Build a list or cards from source records. The component filters invalid URLs and duplicate destinations. |
| [Stack Trace](https://ui.shadcn.com/docs/ai-elements/base/stack-trace) | `StackTrace` | Supply structured frames with file and line information. Use onFrameSelect to open a location and redact private paths before rendering. |
| [Subagent](https://ui.shadcn.com/docs/ai-elements/base/subagent) | `Subagent` | Nest tasks under the delegated agent’s title and status. Update the status independently from the parent run. |
| [Suggestion](https://ui.shadcn.com/docs/ai-elements/base/suggestion) | `Suggestion` | Supply a prompt or use the text label as the prompt. Handle onSelect to insert the selected text into a draft. |
| [Task](https://ui.shadcn.com/docs/ai-elements/base/task) | `Task` | Use status to distinguish pending, running, complete and error states. Place supporting information in the disclosure. |
| [Terminal](https://ui.shadcn.com/docs/ai-elements/base/terminal) | `Terminal` | Pass plain command output and status. The component displays text and does not execute commands. |
| [Test Results](https://ui.shadcn.com/docs/ai-elements/base/test-results) | `TestResults` | Group tests into named suites. Pass durations in milliseconds and include failure messages for failed tests. |
| [Tool](https://ui.shadcn.com/docs/ai-elements/base/tool) | `Tool` | Pass the application’s tool name, status, input and output. Redact secrets and validate tool permissions in your execution layer. |

## Other components and integrations

The legacy AI Elements catalog includes additional code, voice, workflow, and media elements. The current migration table explicitly leaves some as compositions. They should not all become mandatory Skyloom dependencies. [Migration guidance](https://ui.shadcn.com/docs/ai-elements)

| Area | Recommendation for Skyloom | Required behavior before adding |
| --- | --- | --- |
| Artifact, commit, package info, environment variables | Compose Card/Item/Badge/CodeBlock. add focused APIs only when repeated product use warrants them | Version identity, diff semantics, secret masking, copy state |
| Workflow canvas, nodes, edges, handles, controls, panels, toolbar | Optional React Flow integration | Node keyboard movement, focus, connection validation, zoom/pan, graph persistence. see [React Flow](https://reactflow.dev/learn) |
| Audio player, transcription | Native media first. optional higher-level composition | Captions/transcript, seeking, playback errors, keyboard controls |
| Microphone, voice selection, speech input | App-level permissions plus Combobox/Button/Spinner | Permission-denied recovery, unavailable API fallback, recording state, cancellation |
| Persona | Optional animation integration | Reduced motion, loading fallback, decorative semantics |
| Image | Native image or framework image | Alt text, dimensions/aspect ratio, loading/error fallback |
| Web preview, sandbox, JSX preview | Separate opt-in integration | Isolated execution origin, iframe sandbox, content trust, lifecycle cleanup. never evaluate model output in the host app |
| Schema display, snippet | Collapsible/CodeBlock/InputGroup compositions | Large schemas, copy handling, accessible disclosure |
| Open in chat | DropdownMenu composition | Explicit service navigation, app-owned URL construction and data-sharing choice |
| Forms | Keep native props. document React Hook Form/TanStack adapters separately | Validation ownership, focus on invalid input, field descriptions. see [form integration guide](https://ui.shadcn.com/docs/forms/react-hook-form) |
| Registry distribution | Optional distribution channel after package APIs settle | Deterministic registry metadata, dependencies, CSS/token installation. see [registry docs](https://ui.shadcn.com/docs/registry) |

## Implemented variant contract

| Family | Added or available variants in this change |
| --- | --- |
| Button | New `warning`, `info`, `dashed`. 13 total styles, existing sizes/shapes retained |
| Card | New `dashed`, `accent`. eight total styles |
| Input / Textarea / NativeSelect | `default`, `filled`, `classic`, `gradient`, `underline`, `soft` |
| Message | `bubble`, `plain`, `outline`, `soft` |
| InputGroup | `outline`, `soft`, `underline`. four addon alignments |
| Item | `default`, `outline`, `muted`, `accent`. `default`, `sm` and `xs` sizes |
| Field | `vertical`, `horizontal`, `responsive` orientation |
| Combobox | `outline`, `soft` |
| Attachment | `outline`, `soft`, `compact` |
| Sources | `list`, `cards` |
| Trace | `default`, `outline`, `soft` |
| ContextUsage | `default`, `compact` |

Disabled, pending, error, selection, and approval status remain explicit props. Existing component imports continue to work. Neutral and Geist are the new palette and font defaults.

## Catalog consolidation

The 151 original examples now occupy 128 cards. Fourteen cards have an example or dataset picker. Search includes the earlier example names, and the catalog resolves the old fragment links. The counts in the category navigation refer to cards. Each card belongs to the category of its main component.

| Main card | Other examples on that card |
| --- | --- |
| Button | Action and field variants |
| Input & Label | Form Field with a validation error |
| Card | Surface variants |
| Badge | Status variants with alerts |
| Dialog | Classic and modern dialogs |
| Tabs | Line Tabs |
| Chat | Messages and Prompt Input |
| Empty | Empty State with a reset action |
| Suggestion | Grouped suggestions |
| Plan | Task Plan checklist |
| Chart | Token usage, latency, errors, throughput, duration distribution, retrieval quality and agent completion |
| Navbar | Floating and resizable navigation |
| Reveal Text | Typewriter, encrypted, word generation and flipping board effects |
| Cycling Words | Flip Words, Layout Text Flip and Container Text Flip |

The chart examples share their datasets and series definitions with the analytics dashboard. Heatmaps, scatter plots and donut charts have their own controls and data formats. Dialogs, alert dialogs, drawers and sheets retain separate entries because their focus, dismissal and gesture behavior differs.

## Validation

With the documentation server running locally, run `node scripts/audit-reference.mjs` using Node 22.18 or newer and Edge. Set `DOCS_ORIGIN` if the server uses another port. The script checks each preview at desktop width and again at mobile width in dark mode. It records computed styles, Phosphor glyphs, other SVGs, overflow and console exceptions in `.checks/local-audit.json`. Run with `--upstream` to collect the official site’s desktop measurements separately. Compare the same component, state and variant before interpreting a difference. The two sites can use different sample content.

`npm run check` builds the package, typechecks the documentation and generated snippets, verifies token usage and runs the component tests. After `npm run build`, `npm run test:browser` runs the responsive interaction suite. The reference tests check navigation, control metrics, keyboard use, focus, chat submission and toast delivery. Browser measurements depend on the font, operating system, scale and content. The tests do not certify every combination or replace assistive technology testing.
