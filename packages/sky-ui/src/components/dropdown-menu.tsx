"use client";
import { tokenDefaults } from "../generated/tokens";
import type { ComponentPropsWithRef } from "react";
import * as Primitive from "@radix-ui/react-dropdown-menu";
import { cn } from "../lib/utils";
export const DropdownMenu = Primitive.Root;
export const DropdownMenuTrigger = Primitive.Trigger;
export const DropdownMenuGroup = Primitive.Group;
export function DropdownMenuContent({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Content>) {
  return <Primitive.Portal><Primitive.Content sideOffset={tokenDefaults.spacePopover} data-slot="dropdown-menu-content" className={cn("cn-menu-target cn-menu-translucent z-(--sky-layer-modal) max-h-(--radix-dropdown-menu-content-available-height) w-(--radix-dropdown-menu-trigger-width) min-w-menu origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-micro text-popover-foreground shadow-md ring-[length:var(--sky-stroke)] ring-foreground/[var(--sky-alpha-10)] duration-quick data-[side=bottom]:slide-in-from-top-control data-[side=left]:slide-in-from-right-control data-[side=right]:slide-in-from-left-control data-[side=top]:slide-in-from-bottom-control data-[state=closed]:overflow-hidden data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", className)} {...props} /></Primitive.Portal>;
}
export function DropdownMenuItem({ variant="default", inset, className, ...props }: ComponentPropsWithRef<typeof Primitive.Item> & {variant?:"default"|"destructive";inset?:boolean}) {
  return <Primitive.Item data-slot="dropdown-menu-item" data-variant={variant} data-inset={inset ? "" : undefined} className={cn("group/dropdown-menu-item relative flex cursor-default items-center gap-tight rounded-md px-tight py-micro text-label outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-field-sm data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/[var(--sky-alpha-10)] data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/[var(--sky-alpha-20)] data-disabled:pointer-events-none data-disabled:opacity-(--sky-opacity-disabled) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-unit data-[variant=destructive]:*:[svg]:text-destructive", className)} {...props} />;
}
export function DropdownMenuLabel({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Label>) {
  return <Primitive.Label data-slot="dropdown-menu-label" className={cn("px-tight py-micro text-caption font-medium text-muted-foreground data-inset:pl-field-sm", className)} {...props} />;
}
export function DropdownMenuSeparator({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Separator>) {
  return <Primitive.Separator data-slot="dropdown-menu-separator" className={cn("-mx-micro my-micro h-hairline bg-border", className)} {...props} />;
}

export { DropdownMenuPortal, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent } from "./dropdown-menu-parts";
