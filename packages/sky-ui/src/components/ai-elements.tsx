"use client";

import { tokenDefaults } from "../generated/tokens";
import { useId, type ComponentPropsWithRef, type ReactNode } from "react";
import { Button } from "./button";
import { CARET_RIGHT, CHECK, CIRCLE_DASHED, FILE, FLASK, FOLDER, LIST_CHECKS, PATH, ROBOT, STACK, X } from "../imageConfig";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "./hover-card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./collapsible";
import { Combobox, type ComboboxProps } from "./combobox";
import { ContextUsage } from "./context-usage";
import { ToolStatus, TaskPlan, type TaskStatus, type TaskPlanStep } from "./ai-status";
import { Trace, TraceStep, TraceCollapsible, TraceCollapsibleTrigger, TraceCollapsibleContent, TraceLine, TraceTitle, TraceIcon, TraceDescription } from "./trace";
import { Marker, MarkerContent } from "./marker";
import { MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerButton } from "./message-scroller";
import { cn } from "../lib/utils";

export function Context({label = "Context usage", ...props}: ComponentPropsWithRef<typeof ContextUsage>) {
  const valid = Number.isFinite(props.maxTokens) && props.maxTokens > 0 && Number.isFinite(props.usedTokens);
  const percent = valid ? Math.min(100, Math.max(0, Math.round(100 * props.usedTokens / props.maxTokens))) : 0;
  return <HoverCard openDelay={tokenDefaults.durationFast}>
    <HoverCardTrigger asChild>
      <Button variant="ghost" size="sm" aria-label={label + (valid ? " " + percent + "%" : "")}>
        <svg viewBox="0 0 20 20" aria-hidden="true" className="size-icon -rotate-90 fill-none stroke-current" strokeWidth="2">
          <circle cx="10" cy="10" r="8" className="opacity-(--sky-opacity-faint)"/>
          <circle cx="10" cy="10" r="8" pathLength="100" strokeDasharray={percent + " 100"}/>
        </svg>
        {valid ? percent + "%" : label}
      </Button>
    </HoverCardTrigger>
    <HoverCardContent><ContextUsage variant="compact" label={label} {...props}/></HoverCardContent>
  </HoverCard>;
}

export function Plan({steps, title, className, ...props}: ComponentPropsWithRef<typeof TaskPlan>) {
  const count = steps.filter(step => step.status === "complete").length;
  return <section aria-label={title} className={cn("w-full min-w-0 text-label",className)} {...props}>
    <TraceCollapsible defaultOpen>
      <TraceCollapsibleTrigger>
        <TraceLine status={steps.some(step => step.status === "running") ? "running" : undefined}>
          <TraceIcon><PATH /></TraceIcon>
          <TraceTitle>{title}</TraceTitle>
          <TraceDescription>{count} of {steps.length} done</TraceDescription>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <Trace>{steps.map(step => <TraceStep key={step.id} title={step.title} status={step.status}>{step.description}</TraceStep>)}</Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  </section>;
}
export type PlanStep = TaskPlanStep;
export function ModelSelector({effort,...props}: ComboboxProps & {effort?:ComboboxProps}) { return <div className="flex min-w-0 flex-wrap gap-control [&>button]:w-fit"><Combobox {...props} />{effort && <Combobox {...effort}/>}</div>; }
export { Suggestion } from "./ai-status";
export function ChainOfThought({ className, ...props }: ComponentPropsWithRef<typeof Collapsible>) { return <Collapsible className={cn("grid min-w-0 gap-control", className)} {...props} />; }
export function ChainOfThoughtHeader({ children = "Activity summary", ...props }: ComponentPropsWithRef<typeof CollapsibleTrigger>) { return <TraceCollapsibleTrigger {...props}>{children}</TraceCollapsibleTrigger>; }
export function ChainOfThoughtContent(props: ComponentPropsWithRef<typeof CollapsibleContent>) { return <TraceCollapsibleContent {...props} />; }
export const ChainOfThoughtStep = TraceStep;

export type ChatProps = ComponentPropsWithRef<typeof MessageScroller> & { providerProps?: Omit<ComponentPropsWithRef<typeof MessageScrollerProvider>, "children"> };
export function Chat({ className, providerProps, children, ...props }: ChatProps) {
  return <MessageScrollerProvider {...providerProps}><MessageScroller className={cn("h-preview-wide", className)} {...props}><MessageScrollerViewport aria-label="Conversation" tabIndex={0} className="sky-focus"><MessageScrollerContent>{children}</MessageScrollerContent></MessageScrollerViewport><MessageScrollerButton /></MessageScroller></MessageScrollerProvider>;
}
export function Checkpoint({ children, label = "Restore checkpoint", onRestore, disabled, className, ...props }: ComponentPropsWithRef<"div"> & { label?: string; onRestore?: () => void; disabled?: boolean }) {
  return <Marker variant="separator" className={className} {...props}><MarkerContent>{children}</MarkerContent>{onRestore && <Button size="sm" variant="outline" onClick={onRestore} disabled={disabled}>{label}</Button>}</Marker>;
}

export type FileTreeNode = { type: "file"; name: string; path: string } | { type: "folder"; name: string; path: string; children: readonly FileTreeNode[] };
export type FileTreeProps = { files: readonly FileTreeNode[]; selected?: string; onSelect?: (path: string) => void; defaultExpanded?: boolean; className?: string; label?: string };
export function FileTree({ files, selected, onSelect, defaultExpanded = true, className, label = "Files" }: FileTreeProps) {
  function nodes(entries: readonly FileTreeNode[]) { return <ul className="grid min-w-0 gap-control">{entries.map(node => <li key={node.path} className="min-w-0">{node.type === "folder" ? <Collapsible defaultOpen={defaultExpanded}><CollapsibleTrigger className="group/folder flex min-h-0 h-field-sm w-full items-center gap-tight px-control text-label font-medium wrap-anywhere hover:bg-muted"><CARET_RIGHT className="size-glyph-sm group-aria-expanded/folder:rotate-90" aria-hidden="true"/><FOLDER className="size-icon" aria-hidden="true"/>{node.name}</CollapsibleTrigger><CollapsibleContent className="ps-panel">{nodes(node.children)}</CollapsibleContent></Collapsible> : <Button variant={selected === node.path ? "secondary" : "ghost"} aria-current={selected === node.path ? "true" : undefined} size="sm" className="w-full justify-start ps-field-xs whitespace-normal text-start wrap-anywhere" onClick={() => onSelect?.(node.path)}><FILE className="size-icon" aria-hidden="true"/>{node.name}</Button>}</li>)}</ul>; }
  return <nav aria-label={label} className={cn("min-w-0", className)}>{nodes(files)}</nav>;
}
export type QueueItem = { id: string; title: string; description?: ReactNode; status: TaskStatus };
export function Queue({ items, onRemove, label = "Task queue", className }: { items: readonly QueueItem[]; onRemove?: (id: string) => void; label?: string; className?: string }) {
  const id = useId();
  const completed = items.filter(item => item.status === "complete").length;
  return <section aria-labelledby={id} className={cn("grid min-w-0 gap-stack",className)}>
    <TraceCollapsible defaultOpen>
      <TraceCollapsibleTrigger>
        <TraceLine>
          <TraceIcon><LIST_CHECKS /></TraceIcon>
          <TraceTitle id={id}>{label}</TraceTitle>
          <TraceDescription>{completed} of {items.length} done</TraceDescription>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        {!items.length && <p>No queued tasks.</p>}
        {([false,true] as const).map(done => {
          const entries = items.filter(item => (item.status === "complete") === done);
          return entries.length ? <Trace key={String(done)} aria-label={done ? "Completed" : "Remaining"} className="mb-control last:mb-0">
            {entries.map(item => <div key={item.id} className="flex items-center justify-between gap-control">
              <TraceStep title={item.title} status={item.status} description={item.description}/>
              {onRemove && <Button variant="ghost" size="icon-xs" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.title}`}><X aria-hidden="true" /></Button>}
            </div>)}
          </Trace> : null;
        })}
      </TraceCollapsibleContent>
    </TraceCollapsible>
  </section>;
}

export type StackFrame = { id: string; functionName?: string; file: string; line?: number; column?: number };
export function StackTrace({ error, frames, onFrameSelect, className }: { error: string; frames: readonly StackFrame[]; onFrameSelect?: (frame: StackFrame) => void; className?: string }) {
  return <section aria-label="Stack trace" className={cn("min-w-0",className)}>
    <TraceCollapsible defaultOpen>
      <TraceCollapsibleTrigger><TraceLine status="error">
        <TraceIcon><STACK /></TraceIcon>
        <TraceTitle className="whitespace-normal wrap-anywhere">{error}</TraceTitle>
        <TraceDescription>{frames.length} frames</TraceDescription>
      </TraceLine></TraceCollapsibleTrigger>
      <TraceCollapsibleContent><ol className="grid min-w-0 gap-control">
        {frames.map(frame => {
          const location = [frame.file,frame.line,frame.column].filter(value => value != null).join(":");
          const detail = <TraceLine><TraceIcon><FILE /></TraceIcon><TraceTitle>{frame.functionName ?? "anonymous"}</TraceTitle><code className="min-w-0 text-caption wrap-anywhere">{location}</code></TraceLine>;
          return <li key={frame.id} className="min-w-0">{onFrameSelect ? <button type="button" className="sky-focus max-w-full text-start" onClick={() => onFrameSelect(frame)}>{detail}</button> : detail}</li>;
        })}
      </ol></TraceCollapsibleContent>
    </TraceCollapsible>
  </section>;
}
export function Subagent(props: ComponentPropsWithRef<typeof ToolStatus>) { return <TraceStep icon={<ROBOT />} {...props} />; }
export function Task(props: ComponentPropsWithRef<typeof ToolStatus>) { return <TraceStep {...props} />; }
export type TestResult = { id: string; name: string; status: "passed" | "failed" | "skipped" | "running"; error?: string; durationMs?: number };
export type TestSuite = { id: string; name: string; tests: readonly TestResult[] };
export function TestResults({ suites, label = "Test results", className }: { suites: readonly TestSuite[]; label?: string; className?: string }) {
  const tests = suites.flatMap(suite => suite.tests);
  const failed = tests.filter(test => test.status === "failed").length;
  const passed = tests.filter(test => test.status === "passed").length;
  const indicators = { failed: X, passed: CHECK, skipped: CIRCLE_DASHED, running: CIRCLE_DASHED };
  return <section aria-label={label} className={cn("min-w-0",className)}>
    <TraceCollapsible defaultOpen>
      <TraceCollapsibleTrigger><TraceLine status={failed ? "error" : undefined}>
        <TraceIcon><FLASK /></TraceIcon>
        <TraceTitle>{label}</TraceTitle>
        <TraceDescription>{passed} passed{failed ? " · " + failed + " failed" : ""}</TraceDescription>
      </TraceLine></TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        {!tests.length && <p>No test results yet.</p>}
        <Trace>{suites.map(suite => <TraceCollapsible key={suite.id} defaultOpen={suite.tests.some(test => test.status === "failed")}>
          <TraceCollapsibleTrigger><TraceLine>
            <TraceIcon><FILE /></TraceIcon><TraceTitle>{suite.name}</TraceTitle>
            <TraceDescription>{suite.tests.length}</TraceDescription>
          </TraceLine></TraceCollapsibleTrigger>
          <TraceCollapsibleContent><ul className="grid gap-control">
            {suite.tests.map(test => {
              const Indicator = indicators[test.status];
              return <li key={test.id} className="min-w-0">
                <TraceLine status={test.status === "failed" ? "error" : undefined}>
                  <TraceIcon><Indicator /></TraceIcon><TraceTitle>{test.name}</TraceTitle>
                  <TraceDescription>{test.status}{Number.isFinite(test.durationMs) ? ` · ${test.durationMs} ms` : ""}</TraceDescription>
                </TraceLine>
                {test.error && <pre className="mt-control max-w-full overflow-auto rounded-lg bg-code p-inline text-caption text-destructive"><code>{test.error}</code></pre>}
              </li>;
            })}
          </ul></TraceCollapsibleContent>
        </TraceCollapsible>)}</Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  </section>;
}
