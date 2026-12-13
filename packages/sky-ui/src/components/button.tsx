"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-label font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-[length:var(--sky-indicator)] focus-visible:ring-ring/[var(--sky-alpha-50)] active:not-aria-[haspopup]:translate-y-hairline disabled:pointer-events-none disabled:opacity-(--sky-opacity-disabled) aria-invalid:border-destructive aria-invalid:ring-[length:var(--sky-indicator)] aria-invalid:ring-destructive/[var(--sky-alpha-20)] dark:aria-invalid:border-destructive/[var(--sky-alpha-50)] dark:aria-invalid:ring-destructive/[var(--sky-alpha-40)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-unit sky-action",
  { variants: {
    variant: {
      "hover-border-gradient": "sky-gradient-border bg-card text-card-foreground",
      default: "bg-primary text-primary-foreground hover:bg-primary/[var(--sky-alpha-80)]",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary-hover aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
      outline: "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/[var(--sky-alpha-30)] dark:hover:bg-input/[var(--sky-alpha-50)]",
      ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/[var(--sky-alpha-50)]",
      destructive: "bg-destructive/[var(--sky-alpha-10)] text-destructive hover:bg-destructive/[var(--sky-alpha-20)] focus-visible:border-destructive/[var(--sky-alpha-40)] focus-visible:ring-destructive/[var(--sky-alpha-20)] dark:bg-destructive/[var(--sky-alpha-20)] dark:hover:bg-destructive/[var(--sky-alpha-30)] dark:focus-visible:ring-destructive/[var(--sky-alpha-40)]",
      link: "text-primary underline-offset-(--sky-space-xs) hover:underline",
      soft: "bg-secondary text-primary hover:bg-accent",
      success: "bg-success text-success-foreground sky-hover",
      warning: "bg-warning text-warning-foreground sky-hover",
      info: "bg-info text-info-foreground sky-hover",
      dashed: "sky-border border-dashed border-input bg-background hover:bg-secondary",
      classic: "sky-border border-input bg-card text-card-foreground shadow-raised hover:bg-secondary",
    },
    size: {
      "default": "h-field gap-tight px-action has-data-[icon=inline-end]:pr-control has-data-[icon=inline-start]:pl-control",
      "xs": "h-field-xs gap-micro rounded-md px-control text-caption in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-tight has-data-[icon=inline-start]:pl-tight [&_svg:not([class*='size-'])]:size-inline",
      "sm": "h-field-sm gap-micro rounded-md px-action text-small in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-tight has-data-[icon=inline-start]:pl-tight [&_svg:not([class*='size-'])]:size-glyph-sm",
      "lg": "h-field-lg gap-tight px-action has-data-[icon=inline-end]:pr-control has-data-[icon=inline-start]:pl-control",
      "icon": "size-field",
      "icon-xs": "size-field-xs rounded-md in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-inline",
      "icon-sm": "size-field-sm rounded-md in-data-[slot=button-group]:rounded-lg",
      "icon-lg": "size-field-lg",
    },
    shape: { default: "", pill: "rounded-capsule", square: "rounded-none" },
  }, defaultVariants: { variant: "default", size: "default" } },
);

export type ButtonProps = React.ComponentPropsWithRef<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, shape, asChild = false, type, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return <Component data-slot="button" data-variant={variant ?? "default"} data-size={size ?? "default"} type={asChild ? type : (type ?? "button")} className={cn(buttonVariants({ variant, size, shape }), className)} {...props} />;
}
