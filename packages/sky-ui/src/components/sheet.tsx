"use client";

import type { ComponentPropsWithRef } from "react";
import * as Primitive from "@radix-ui/react-dialog";
import { Button } from "./button";
import { X } from "../imageConfig";
import { cn } from "../lib/utils";
export function SheetTitle({className,...props}: ComponentPropsWithRef<typeof Primitive.Title>) {
  return <Primitive.Title data-slot="sheet-title" className={cn("font-heading text-body font-medium text-foreground",className)} {...props}/>;
}
export function SheetDescription({className,...props}: ComponentPropsWithRef<typeof Primitive.Description>) {
  return <Primitive.Description data-slot="sheet-description" className={cn("text-label text-muted-foreground",className)} {...props}/>;
}
export function SheetFooter({className,...props}: ComponentPropsWithRef<"div">) {
  return <div data-slot="sheet-footer" className={cn("mt-auto flex flex-col gap-control p-unit",className)} {...props}/>;
}
export const Sheet = Primitive.Root;
export const SheetTrigger = Primitive.Trigger;
export const SheetClose = Primitive.Close;
export { SheetHeader } from "./sheet-parts";

export function SheetContent({ children, className, side = "right", showCloseButton = true, closeLabel = "Close panel", ...props }: ComponentPropsWithRef<typeof Primitive.Content> & { side?: "left" | "right" | "top" | "bottom"; showCloseButton?: boolean; closeLabel?: string }) {
  return <Primitive.Portal>
    <Primitive.Overlay className="sky-overlay fixed inset-0 bg-overlay supports-backdrop-filter:backdrop-blur-xs" />
    <Primitive.Content data-slot="sheet-content" data-side={side} className={cn("sky-sheet sky-modal fixed flex flex-col max-h-dvh w-full gap-stack overflow-y-auto bg-popover p-unit text-label text-popover-foreground shadow-lg has-[>[data-slot=sheet-header]]:p-0", {right: "inset-y-0 right-0 h-dvh w-3/4 border-s sm:max-w-sm", left: "inset-y-0 left-0 h-dvh w-3/4 border-e sm:max-w-sm", top:"inset-x-0 top-0", bottom:"inset-x-0 bottom-0"}[side], className)} {...props}>
      {showCloseButton && <Primitive.Close asChild><Button variant="ghost" size="icon-sm" className="absolute top-inline end-inline" aria-label={closeLabel}><X /></Button></Primitive.Close>}
      {children}
    </Primitive.Content>
  </Primitive.Portal>;
}
