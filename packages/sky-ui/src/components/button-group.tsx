import type { ComponentPropsWithRef } from "react";
import { buttonGroupVariants } from "./button-group-parts";
import { cn } from "../lib/utils";

export function ButtonGroup({ className, orientation = "horizontal", ...props }: ComponentPropsWithRef<"div"> & { orientation?: "horizontal" | "vertical" }) {
  return <div role="group" data-slot="button-group" data-orientation={orientation} className={cn(buttonGroupVariants({orientation}), "min-w-0", className)} {...props} />;
}

export function Kbd({ className, ...props }: ComponentPropsWithRef<"kbd">) {
  return <kbd data-slot="kbd" className={cn("pointer-events-none inline-flex h-badge w-fit min-w-badge items-center justify-center gap-micro rounded-sm bg-muted px-micro font-sans text-caption font-medium text-muted-foreground select-none in-data-[slot=tooltip-content]:bg-background/[var(--sky-alpha-20)] in-data-[slot=tooltip-content]:text-background dark:in-data-[slot=tooltip-content]:bg-background/[var(--sky-alpha-10)] [&_svg:not([class*='size-'])]:size-inline", className)} {...props} />;
}

export { ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants } from "./button-group-parts";
