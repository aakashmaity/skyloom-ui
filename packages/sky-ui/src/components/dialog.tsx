"use client";

import type { ComponentPropsWithRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import * as Primitive from "@radix-ui/react-dialog";
import { Button } from "./button";
import { X } from "../imageConfig";
import { cn } from "../lib/utils";

export const Dialog = Primitive.Root;
export const DialogTrigger = Primitive.Trigger;
export const DialogClose = Primitive.Close;
export const DialogPortal = Primitive.Portal;
export function DialogOverlay({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Overlay>) { return <Primitive.Overlay className={cn("fixed inset-0 isolate z-(--sky-layer-modal) bg-overlay duration-quick supports-backdrop-filter:backdrop-blur-xs data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0", className)} {...props} />; }

const dialogVariants = cva("sky-modal-fit overflow-y-auto fixed top-1/2 left-1/2 z-(--sky-layer-modal) grid w-full max-w-[calc(100%-var(--sky-space-2xl))] -translate-x-1/2 -translate-y-1/2 gap-unit rounded-xl bg-popover p-unit text-label text-popover-foreground ring-[length:var(--sky-stroke)] ring-foreground/[var(--sky-alpha-10)] transition-none duration-quick outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", {
  variants: {
    variant: { default: "", classic: "rounded-control border-input", modern: "rounded-modal shadow-raised" },
    size: { default: "sm:max-w-sm", sm: "tablet:max-w-dialog-sm", lg: "tablet:max-w-dialog-lg" },
  }, defaultVariants: { variant: "default", size: "default" },
});
export type DialogContentProps = ComponentPropsWithRef<typeof Primitive.Content> & VariantProps<typeof dialogVariants> & { closeLabel?: string; showClose?: boolean; showCloseButton?: boolean };

export function DialogContent({ children, className, variant, size, closeLabel = "Close dialog", showCloseButton, showClose = showCloseButton ?? true, ...props }: DialogContentProps) {
  return <Primitive.Portal>
    <Primitive.Overlay className="fixed inset-0 isolate z-(--sky-layer-modal) bg-overlay duration-quick supports-backdrop-filter:backdrop-blur-xs data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
    <Primitive.Content data-slot="dialog-content" className={cn(dialogVariants({ variant, size }), className)} {...props}>
      {showClose && <Primitive.Close asChild><Button variant="ghost" size="icon-sm" className="absolute top-control end-control" aria-label={closeLabel}><X /></Button></Primitive.Close>}
      {children}
    </Primitive.Content>
  </Primitive.Portal>;
}
export function DialogHeader({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div data-slot="dialog-header" className={cn("flex flex-col gap-control pe-stack", className)} {...props} />;
}
export function DialogTitle({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Title>) {
  return <Primitive.Title data-slot="dialog-title" className={cn("font-heading text-body leading-none font-medium", className)} {...props} />;
}
export function DialogDescription({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Description>) {
  return <Primitive.Description data-slot="dialog-description" className={cn("text-label text-muted-foreground *:[a]:underline *:[a]:underline-offset-(--sky-indicator) *:[a]:hover:text-foreground", className)} {...props} />;
}
export function DialogFooter({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div data-slot="dialog-footer" className={cn("-mx-unit -mb-unit flex flex-col-reverse gap-control rounded-b-xl border-t bg-muted/[var(--sky-alpha-50)] p-unit sm:flex-row sm:justify-end", className)} {...props} />;
}
