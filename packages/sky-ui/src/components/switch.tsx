"use client";

import type { ComponentPropsWithRef } from "react";
import * as Primitive from "@radix-ui/react-switch";
import { cn } from "../lib/utils";

export function Switch({ className, size = "default", ...props }: ComponentPropsWithRef<typeof Primitive.Root> & { size?: "sm" | "default" }) {
  return <Primitive.Root data-slot="switch" data-size={size} className={cn("peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-inline after:-inset-y-control focus-visible:border-ring focus-visible:ring-[length:var(--sky-indicator)] focus-visible:ring-ring/[var(--sky-alpha-50)] aria-invalid:border-destructive aria-invalid:ring-[length:var(--sky-indicator)] aria-invalid:ring-destructive/[var(--sky-alpha-20)] data-[size=default]:h-switch data-[size=default]:w-field data-[size=sm]:h-glyph-sm data-[size=sm]:w-field-xs dark:aria-invalid:border-destructive/[var(--sky-alpha-50)] dark:aria-invalid:ring-destructive/[var(--sky-alpha-40)] data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/[var(--sky-alpha-80)] data-disabled:cursor-not-allowed data-disabled:opacity-(--sky-opacity-disabled)", className)} {...props}>
    <Primitive.Thumb data-slot="switch-thumb" className="pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-unit group-data-[size=sm]/switch:size-inline group-data-[size=default]/switch:data-[state=checked]:translate-x-[calc(100%-calc(var(--sky-stroke)*2))] group-data-[size=sm]/switch:data-[state=checked]:translate-x-[calc(100%-calc(var(--sky-stroke)*2))] dark:data-[state=checked]:bg-primary-foreground group-data-[size=default]/switch:data-[state=unchecked]:translate-x-0 group-data-[size=sm]/switch:data-[state=unchecked]:translate-x-0 dark:data-[state=unchecked]:bg-foreground rtl:data-[state=checked]:-translate-x-[calc(100%-var(--sky-space-xs)/2)]" />
  </Primitive.Root>;
}
