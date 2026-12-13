"use client";

import type { ComponentPropsWithRef } from "react";
import { TraceCollapsible as Collapsible, TraceCollapsibleTrigger as CollapsibleTrigger, TraceCollapsibleContent as CollapsibleContent } from "./trace";
import { GLOBE } from "../imageConfig";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "./hover-card";
import { cn } from "../lib/utils";

export type Source = { url: string; title?: string; description?: string };
export function sourceUrl(value: string): string | undefined {
  if (value.startsWith("/")) {
    if (value.startsWith("//") || /[\\\r\n\t]/.test(value)) return undefined;
    return value;
  }
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : undefined;
  } catch { return undefined; }
}

function sourceLabel(href: string) {
  return href.startsWith("/") ? href : new URL(href).hostname;
}
export type SourcesProps = Omit<ComponentPropsWithRef<typeof Collapsible>, "children"> & { sources: readonly Source[]; variant?: "list" | "cards"; label?: string };
export function Sources({ sources, variant = "list", label = "Sources", className, ...props }: SourcesProps) {
  const unique = [...new Map(sources.flatMap(source => { const url = sourceUrl(source.url); return url ? [[url, { ...source, url }] as const] : []; })).values()];
  return <Collapsible className={cn("min-w-0", className)} {...props}>
    <CollapsibleTrigger><GLOBE aria-hidden="true" className="size-icon"/>{label} ({unique.length})</CollapsibleTrigger>
    <CollapsibleContent><ul className={cn("grid gap-control", variant === "cards" && "tablet:grid-cols-2")}>
      {unique.map(source => <li key={source.url} className="min-w-0"><a href={source.url} target="_blank" rel="noopener noreferrer" className={cn("sky-focus block rounded-md text-label wrap-anywhere hover:text-foreground", variant === "cards" && "p-inline border")}>
        <span className="font-medium underline">{source.title || sourceLabel(source.url)}</span><span className="sr-only"> (opens in a new tab)</span>{source.description && <p className="mt-control text-muted-foreground">{source.description}</p>}
      </a></li>)}
    </ul></CollapsibleContent>
  </Collapsible>;
}
export function InlineCitation({ source, children, className, ...props }: Omit<ComponentPropsWithRef<"a">, "href"> & { source: Source }) {
  const href = sourceUrl(source.url);
  if (!href) return <span className={className}>{children ?? source.title ?? "Source unavailable"}</span>;
  return <HoverCard><HoverCardTrigger asChild><a {...props} href={href} target="_blank" rel="noopener noreferrer" className={cn("sky-focus mx-fine inline-flex h-field-xs items-center justify-center gap-micro rounded-2xl border border-transparent bg-muted px-action align-middle text-caption font-medium text-muted-foreground hover:text-foreground", className)}>{children ?? source.title ?? sourceLabel(href)}<span className="sr-only"> (opens in a new tab)</span></a></HoverCardTrigger><HoverCardContent className="grid gap-control wrap-anywhere"><strong>{source.title ?? sourceLabel(href)}</strong>{source.description && <p>{source.description}</p>}<span className="text-caption text-muted-foreground">{sourceLabel(href)}</span></HoverCardContent></HoverCard>;
}
