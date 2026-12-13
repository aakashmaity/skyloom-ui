"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";
import { CARET_RIGHT, CHECK_CIRCLE, CIRCLE, RADIO_BUTTON, WARNING_CIRCLE } from "../imageConfig";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./collapsible";
import type { TaskStatus } from "./ai-status";
import { cn } from "../lib/utils";

export type TraceProps = ComponentPropsWithRef<"div"> & { variant?: "default" | "outline" | "soft" };

export function Trace({ className, variant = "default", ...props }: TraceProps) {
  return <div data-slot="trace" aria-label="Activity" className={cn(
    "flex w-full min-w-0 flex-col gap-control *:has-[>[data-slot=trace-line]]:flex *:has-[>[data-slot=trace-line]]:w-fit *:has-[>[data-slot=trace-line]]:max-w-full *:has-[>[data-slot=trace-line]]:min-w-0 *:has-[>[data-slot=trace-line]]:rounded-md *:has-[>[data-slot=trace-line]]:text-left *:has-[>[data-slot=trace-line]]:outline-none *:has-[>[data-slot=trace-line]]:focus-visible:ring-[length:var(--sky-indicator)] *:has-[>[data-slot=trace-line]]:focus-visible:ring-ring/[var(--sky-alpha-50)] text-label",
    variant === "outline" && "rounded-lg border p-inline",
    variant === "soft" && "rounded-lg bg-muted p-inline", className
  )} {...props} />;
}

export function TraceCollapsible({className, ...props}: ComponentPropsWithRef<typeof Collapsible>) {
  return <Collapsible data-slot="trace-collapsible" className={cn("flex w-full min-w-0 flex-col",className)} {...props}/>;
}

export function TraceCollapsibleTrigger({ className, children, ...props }: ComponentPropsWithRef<typeof CollapsibleTrigger>) {
  return <CollapsibleTrigger data-slot="trace-collapsible-trigger" className={cn(
    "group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 cursor-pointer items-center gap-micro rounded-md text-start text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[length:var(--sky-indicator)] focus-visible:ring-ring/[var(--sky-alpha-50)] has-[[data-status=error]]:text-destructive min-h-0 text-label", className
  )} {...props}>
    {children}
    <CARET_RIGHT aria-hidden="true" className="size-glyph-sm shrink-0 rtl:-scale-x-100 transition-transform group-aria-expanded/trace-collapsible-trigger:rotate-90" />
  </CollapsibleTrigger>;
}

export function TraceCollapsibleContent({ className, children, ...props }: ComponentPropsWithRef<typeof CollapsibleContent>) {
  return <CollapsibleContent data-slot="trace-collapsible-content" className="min-w-0 overflow-hidden duration-normal [--radix-accordion-content-height:var(--radix-collapsible-content-height)] data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up" {...props}>
    <div data-slot="trace-collapsible-content-inner" className={cn("mt-control mb-micro ms-[calc(var(--sky-space-sm)-var(--sky-stroke))] min-w-0 border-s pe-micro ps-unit leading-relaxed wrap-break-word text-muted-foreground",className)}>{children}</div>
  </CollapsibleContent>;
}

export function TraceLine({ className, status, ...props }: ComponentPropsWithRef<"span"> & { status?: TaskStatus }) {
  return <span data-slot="trace-line" data-status={status} className={cn("flex w-fit max-w-full min-w-0 items-center gap-control text-label text-muted-foreground transition-colors in-[a,button]:cursor-pointer in-[a:hover,button:hover]:text-foreground data-[status=error]:text-destructive data-[status=error]:in-[a:hover,button:hover]:text-destructive data-[status=pending]:opacity-(--sky-opacity-muted) data-[status=running]:*:data-[slot=trace-title]:shimmer",className)} {...props}/>;
}
export function TraceIcon({ className, ...props }: ComponentPropsWithRef<"span">) {
  return <span aria-hidden="true" data-slot="trace-icon" className={cn("flex size-unit shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-unit [[data-slot=trace-title]~&]:-ml-micro",className)} {...props}/>;
}
export function TraceTitle({ className, ...props }: ComponentPropsWithRef<"span">) {
  return <span data-slot="trace-title" className={cn("min-w-0 truncate motion-reduce:shimmer-none",className)} {...props}/>;
}
export function TraceDescription({ className, ...props }: ComponentPropsWithRef<"span">) {
  return <span data-slot="trace-description" className={cn("shrink-0 text-muted-foreground/[var(--sky-alpha-70)] tabular-nums", className)} {...props}/>;
}

const statusIcons = {pending: CIRCLE, running: RADIO_BUTTON, complete: CHECK_CIRCLE, error: WARNING_CIRCLE};
const labels = {pending: "Pending", running: "Running", complete: "Complete", error: "Error"};

export type TraceStepProps = Omit<ComponentPropsWithRef<"div">, "title"> & {
  title: ReactNode;
  status?: TaskStatus;
  description?: ReactNode;
  children?: ReactNode;
  icon?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function TraceStep({ title, status = "pending", description, children, icon, open, defaultOpen, onOpenChange, className, ...props }: TraceStepProps) {
  const StatusIcon = statusIcons[status];
  const line = <TraceLine status={status}>
    <TraceIcon>{icon ?? <StatusIcon />}</TraceIcon>
    <TraceTitle className="whitespace-normal wrap-anywhere">{title}</TraceTitle>
    <span className="sr-only">{labels[status]}</span>
  </TraceLine>;
  return <div data-status={status} className={cn("min-w-0", className)} {...props}>
    {children != null ? <TraceCollapsible open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <TraceCollapsibleTrigger>{line}</TraceCollapsibleTrigger>
      <TraceCollapsibleContent className="grid gap-control">{description && <div>{description}</div>}{children}</TraceCollapsibleContent>
    </TraceCollapsible> : <>{line}{description && <div className="ps-field-xs text-label text-muted-foreground">{description}</div>}</>}
  </div>;
}
