import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/utils";

export function Alert({ className, variant = "default", role = "status", ...props }: ComponentPropsWithRef<"div"> & { variant?: "default" | "destructive" | "success" | "warning" | "info" }) {
  return <div role={role} data-slot="alert" className={cn("group/alert relative grid w-full gap-fine rounded-lg border px-action py-control text-left text-label has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-menu-small has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-control *:[svg]:row-span-2 *:[svg]:translate-y-fine *:[svg]:text-current *:[svg:not([class*='size-'])]:size-unit", {
    default: "border-border bg-card text-card-foreground", destructive: "bg-card text-destructive *:data-[slot=alert-description]:text-destructive/[var(--sky-alpha-90)] *:[svg]:text-current", success: "border-success text-success",
    warning: "border-warning text-warning", info: "border-info text-info",
  }[variant], className)} {...props} />;
}
export function AlertTitle({ className, ...props }: ComponentPropsWithRef<"h3">) {
  return <h3 data-slot="alert-title" className={cn("font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-(--sky-indicator) [&_a]:hover:text-foreground", className)} {...props} />;
}
export function AlertDescription({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div data-slot="alert-description" className={cn("text-label text-balance text-muted-foreground tablet:text-pretty [&_a]:underline [&_a]:underline-offset-(--sky-indicator) [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-unit", className)} {...props} />;
}

export { AlertAction } from "./alert-parts";
