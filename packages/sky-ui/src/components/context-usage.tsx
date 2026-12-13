"use client";

import type { ComponentPropsWithRef } from "react";
import { Progress } from "./progress";
import { cn } from "../lib/utils";

export type ContextUsageProps = ComponentPropsWithRef<"div"> & { usedTokens: number; maxTokens: number; label?: string; variant?: "default" | "compact" };
export function ContextUsage({ usedTokens, maxTokens, label = "Context usage", variant = "default", className, ...props }: ContextUsageProps) {
  const validLimit = Number.isFinite(maxTokens) && maxTokens > 0;
  const used = Number.isFinite(usedTokens) ? Math.max(0, usedTokens) : 0;
  const percent = validLimit ? Math.min(100, used / maxTokens * 100) : null;
  return <div className={cn("grid min-w-0 gap-control", variant === "default" && "sky-border rounded-control border-border p-inline", className)} {...props}>
    <div className="flex flex-wrap justify-between gap-control text-label"><span>{label}</span><span className="text-muted-foreground">{validLimit ? `${used.toLocaleString("en-US")} / ${maxTokens.toLocaleString("en-US")} tokens` : "Context limit unavailable"}</span></div>
    <Progress value={percent} aria-label={label} />
  </div>;
}
