import type { ComponentPropsWithRef } from "react";
import { SPINNER } from "../imageConfig";
import { cn } from "../lib/utils";

export function Skeleton({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div aria-hidden="true" data-slot="skeleton" className={cn("sky-skeleton h-field rounded-md bg-muted", className)} {...props} />;
}
export function Spinner({ className, label = "Loading", ...props }: ComponentPropsWithRef<"span"> & { label?: string }) {
  return <span role="status" className={cn("inline-flex items-center gap-control", className)} {...props}>
    <SPINNER aria-hidden="true" data-slot="spinner" className="size-icon shrink-0 motion-safe:animate-spin" /><span className="sr-only">{label}</span>
  </span>;
}
