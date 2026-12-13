"use client";
import type { ComponentPropsWithRef } from "react";
import * as Primitive from "@radix-ui/react-radio-group";
import { cn } from "../lib/utils";
export function RadioGroup({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Root>) {
  return <Primitive.Root data-slot="radio-group" className={cn("grid w-full gap-control", className)} {...props} />;
}
export function RadioGroupItem({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Item>) {
  return <Primitive.Item data-slot="radio-group-item" className={cn("group/radio-group-item peer relative flex aspect-square size-unit shrink-0 rounded-full border border-input outline-none group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-[state=checked]:border-input after:absolute after:-inset-x-inline after:-inset-y-control focus-visible:border-ring focus-visible:ring-[length:var(--sky-indicator)] focus-visible:ring-ring/[var(--sky-alpha-50)] disabled:cursor-not-allowed disabled:opacity-(--sky-opacity-disabled) aria-invalid:border-destructive aria-invalid:ring-[length:var(--sky-indicator)] aria-invalid:ring-destructive/[var(--sky-alpha-20)] aria-invalid:aria-checked:border-primary dark:bg-input/[var(--sky-alpha-30)] dark:aria-invalid:border-destructive/[var(--sky-alpha-50)] dark:aria-invalid:ring-destructive/[var(--sky-alpha-40)] data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground group-has-[:focus-visible]/field-label:data-[state=checked]:border-primary dark:data-[state=checked]:bg-primary", className)} {...props}>
    <Primitive.Indicator className="flex size-unit items-center justify-center"><span className="size-control rounded-full bg-primary-foreground" /></Primitive.Indicator>
  </Primitive.Item>;
}
