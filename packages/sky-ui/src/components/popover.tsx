"use client";
import type { ComponentPropsWithRef } from "react";
import * as Primitive from "@radix-ui/react-popover";
import { cn } from "../lib/utils";
export const Popover = Primitive.Root;
export const PopoverTrigger = Primitive.Trigger;
export const PopoverClose = Primitive.Close;
export function PopoverContent({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Content>) {
  return <Primitive.Portal><Primitive.Content data-slot="popover-content" className={cn("z-(--sky-layer-modal) flex w-floating origin-(--radix-popover-content-transform-origin) flex-col gap-action rounded-lg bg-popover p-action text-label text-popover-foreground shadow-md ring-[length:var(--sky-stroke)] ring-foreground/[var(--sky-alpha-10)] outline-hidden duration-quick data-[side=bottom]:slide-in-from-top-control data-[side=left]:slide-in-from-right-control data-[side=right]:slide-in-from-left-control data-[side=top]:slide-in-from-bottom-control data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 sky-floating-fit", className)} {...props} /></Primitive.Portal>;
}

export { PopoverAnchor, PopoverDescription, PopoverHeader, PopoverTitle } from "./popover-parts";
