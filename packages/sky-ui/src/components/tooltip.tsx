"use client";

import { tokenDefaults } from "../generated/tokens";
import type { ComponentPropsWithRef } from "react";
import * as Primitive from "@radix-ui/react-tooltip";
import { cn } from "../lib/utils";
export const TooltipProvider = Primitive.Provider;
export const Tooltip = Primitive.Root;
export const TooltipTrigger = Primitive.Trigger;
export function TooltipContent({ className, children, ...props }: ComponentPropsWithRef<typeof Primitive.Content>) {
  return <Primitive.Portal><Primitive.Content sideOffset={tokenDefaults.spacePopover} data-slot="tooltip-content" className={cn("z-(--sky-layer-modal) inline-flex w-fit max-w-xs origin-(--radix-tooltip-content-transform-origin) items-center gap-tight rounded-md bg-foreground px-inline py-tight text-caption text-background has-data-[slot=kbd]:pr-tight data-[side=bottom]:slide-in-from-top-control data-[side=left]:slide-in-from-right-control data-[side=right]:slide-in-from-left-control data-[side=top]:slide-in-from-bottom-control **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-(--sky-layer-modal) **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", className)} {...props}>
    {children}<Primitive.Arrow className="fill-foreground" />
  </Primitive.Content></Primitive.Portal>;
}
