"use client";

import type { ReactNode } from "react";
import { BRAIN, TERMINAL } from "../imageConfig";
import { TraceStep } from "./trace";
import { type TaskStatus } from "./ai-status";
import { cn } from "../lib/utils";

export type ToolProps = { title: string; status: TaskStatus; input?: string; output?: string; error?: string; children?: ReactNode; defaultOpen?: boolean; open?: boolean; onOpenChange?: (open: boolean) => void; className?: string };
export function Tool({ input, output, error, children, ...props }: ToolProps) {
  return <TraceStep icon={<TERMINAL />} {...props}><div className="grid min-w-0 gap-stack">
    {input !== undefined && <ToolText label="Input" text={input} />}
    {output !== undefined && <ToolText label="Output" text={output} />}
    {error && <p role="alert" className="text-destructive wrap-anywhere">{error}</p>}{children}
  </div></TraceStep>;
}
function ToolText({ label, text }: { label: string; text: string }) { return <div className="min-w-0"><h4 className="mb-control font-medium">{label}</h4><pre tabIndex={0} aria-label={label} className="sky-focus max-w-full overflow-auto rounded-control bg-muted p-inline text-caption"><code>{text}</code></pre></div>; }
export function Reasoning({ summary = "Activity summary", children, status = "complete", ...props }: Omit<ToolProps, "title" | "input" | "output" | "error" | "status"> & { summary?: string; status?: ToolProps["status"] }) {
  return <TraceStep icon={<BRAIN />} title={summary} status={status} {...props}>{children}</TraceStep>;
}
export type TerminalProps = { output: string; title?: string; status?: TaskStatus; className?: string };
export function Terminal({ output, title = "Terminal output", status = "complete", className }: TerminalProps) {
  return <TraceStep title={title} status={status} icon={<TERMINAL />} className={className} defaultOpen>
    <pre tabIndex={0} aria-label={title} className="sky-focus max-h-preview-wide overflow-auto rounded-lg bg-code p-inline font-mono text-small leading-relaxed text-foreground"><code>{output}</code></pre>
  </TraceStep>;
}
