"use client";

import * as React from "react";
import * as Primitive from "@radix-ui/react-select";
import { cn } from "../lib/utils";
import { CARET, CARET_UP, CHECK } from "../imageConfig";

export const Select = Primitive.Root;
export const SelectValue = Primitive.Value;
export const SelectGroup = Primitive.Group;
export function SelectLabel({className,...props}:React.ComponentPropsWithRef<typeof Primitive.Label>){return <Primitive.Label data-slot="select-label" className={cn("px-tight py-micro text-caption text-muted-foreground",className)} {...props}/>;}

export function SelectTrigger({ size="default", children, className, ...props }: React.ComponentPropsWithRef<typeof Primitive.Trigger> & {size?:"default"|"sm"}) {
  return <Primitive.Trigger data-slot="select-trigger" data-size={size} className={cn("flex w-fit items-center justify-between gap-tight rounded-lg border border-input bg-transparent py-control pr-control pl-action text-label whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-[length:var(--sky-indicator)] focus-visible:ring-ring/[var(--sky-alpha-50)] disabled:cursor-not-allowed disabled:opacity-(--sky-opacity-disabled) aria-invalid:border-destructive aria-invalid:ring-[length:var(--sky-indicator)] aria-invalid:ring-destructive/[var(--sky-alpha-20)] data-placeholder:text-muted-foreground data-[size=default]:h-field data-[size=sm]:h-field-sm data-[size=sm]:rounded-md *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-tight dark:bg-input/[var(--sky-alpha-30)] dark:hover:bg-input/[var(--sky-alpha-50)] dark:aria-invalid:border-destructive/[var(--sky-alpha-50)] dark:aria-invalid:ring-destructive/[var(--sky-alpha-40)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-unit", className)} {...props}>
    {children}<Primitive.Icon asChild><CARET className="text-muted-foreground" /></Primitive.Icon>
  </Primitive.Trigger>;
}
export function SelectContent({ children, className, position = "popper", ...props }: React.ComponentPropsWithRef<typeof Primitive.Content>) {
  return <Primitive.Portal><Primitive.Content position={position} data-slot="select-content" className={cn("cn-menu-target cn-menu-translucent relative z-(--sky-layer-modal) max-h-(--radix-select-content-available-height) min-w-menu-wide origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-[length:var(--sky-stroke)] ring-foreground/[var(--sky-alpha-10)] duration-quick data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-control data-[side=left]:slide-in-from-right-control data-[side=right]:slide-in-from-left-control data-[side=top]:slide-in-from-bottom-control data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 sky-select-content", className)} {...props}>
    <Primitive.ScrollUpButton className="flex items-center justify-center py-control"><CARET_UP /></Primitive.ScrollUpButton>
    <Primitive.Viewport className="p-micro">{children}</Primitive.Viewport>
    <Primitive.ScrollDownButton className="flex items-center justify-center py-control"><CARET /></Primitive.ScrollDownButton>
  </Primitive.Content></Primitive.Portal>;
}
export function SelectItem({ children, className, ...props }: React.ComponentPropsWithRef<typeof Primitive.Item>) {
  return <Primitive.Item data-slot="select-item" className={cn("relative flex w-full cursor-default items-center gap-tight rounded-md py-micro pr-field pl-tight text-label outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-(--sky-opacity-disabled) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-unit *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-control", className)} {...props}>
    <span className="pointer-events-none absolute end-control flex size-icon items-center justify-center"><Primitive.ItemIndicator asChild><CHECK /></Primitive.ItemIndicator></span>
    <Primitive.ItemText>{children}</Primitive.ItemText>
  </Primitive.Item>;
}

export { SelectScrollDownButton, SelectScrollUpButton, SelectSeparator } from "./select-parts";
