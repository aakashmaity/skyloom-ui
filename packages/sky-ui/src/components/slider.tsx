"use client";
import type { ComponentPropsWithRef } from "react";
import * as Primitive from "@radix-ui/react-slider";
import { cn } from "../lib/utils";
export function Slider({ className, value, defaultValue = [0], thumbLabels, ...props }: ComponentPropsWithRef<typeof Primitive.Root> & { thumbLabels?: string[] }) {
  return <Primitive.Root value={value} defaultValue={defaultValue} data-slot="slider" className={cn("relative flex w-full touch-none items-center select-none data-disabled:opacity-(--sky-opacity-disabled) data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-menu-lg data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col", className)} {...props}>
    <Primitive.Track data-slot="slider-track" className="relative grow overflow-hidden rounded-full bg-muted data-[orientation=horizontal]:h-micro data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-micro">
      <Primitive.Range data-slot="slider-range" className="absolute bg-primary select-none data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full" />
    </Primitive.Track>
    {(value ?? defaultValue).map((_, index) => <Primitive.Thumb key={index} aria-label={thumbLabels?.[index] ?? props["aria-label"] ?? `Value ${index + 1}`} data-slot="slider-thumb" className="relative block size-inline shrink-0 rounded-full border border-ring bg-slider-thumb ring-ring/[var(--sky-alpha-50)] transition-[color,box-shadow] select-none after:absolute after:-inset-control hover:ring-[length:var(--sky-indicator)] focus-visible:ring-[length:var(--sky-indicator)] focus-visible:outline-hidden active:ring-[length:var(--sky-indicator)] disabled:pointer-events-none disabled:opacity-(--sky-opacity-disabled)" />)}
  </Primitive.Root>;
}
