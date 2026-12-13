"use client";

import { useState } from "react";
import { buttonVariants, type ButtonProps } from "./button";
import { cn } from "../lib/utils";

export type ToggleProps = Omit<ButtonProps, "asChild" | "aria-pressed" | "defaultValue"> & { pressed?: boolean; defaultPressed?: boolean; onPressedChange?: (pressed: boolean) => void };
export function Toggle({ pressed, defaultPressed = false, onPressedChange, onClick, className, size, shape, variant = "default", ...props }: ToggleProps) {
  const [internal, setInternal] = useState(defaultPressed);
  const active = pressed ?? internal;
  return <button type="button" data-slot="toggle" {...props} aria-pressed={active} data-state={active ? "on" : "off"} className={cn(toggleVariants({variant, size}),shape==="pill" && "rounded-full",shape==="square" && "rounded-none", className)} onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (pressed === undefined) setInternal(!active);
    onPressedChange?.(!active);
  }} />;
}

export function toggleVariants({ variant = "default", size = "default", className }: Pick<ButtonProps, "variant" | "size" | "className"> = {}) {
  const style = variant === "outline" ? "border border-input bg-transparent hover:bg-muted" : variant === "default" || variant === "ghost" ? "bg-transparent" : buttonVariants({variant, size});
  const dimensions = size === "sm" ? "h-field-sm min-w-field-sm rounded-md px-action text-small has-data-[icon=inline-end]:pr-tight has-data-[icon=inline-start]:pl-tight [&_svg:not([class*='size-'])]:size-glyph-sm" : size === "lg" ? "h-field-lg min-w-field-lg px-action has-data-[icon=inline-end]:pr-control has-data-[icon=inline-start]:pl-control" : size === "default" ? "h-field min-w-field px-action has-data-[icon=inline-end]:pr-control has-data-[icon=inline-start]:pl-control" : buttonVariants({size, variant:"ghost"});
  return cn("group/toggle inline-flex items-center justify-center gap-micro rounded-lg text-label font-medium whitespace-nowrap transition-all outline-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-[length:var(--sky-indicator)] focus-visible:ring-ring/[var(--sky-alpha-50)] disabled:pointer-events-none disabled:opacity-(--sky-opacity-disabled) aria-invalid:border-destructive aria-invalid:ring-destructive/[var(--sky-alpha-20)] aria-pressed:bg-muted data-[state=on]:bg-muted dark:aria-invalid:ring-destructive/[var(--sky-alpha-40)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-unit", dimensions, style, className);
}
