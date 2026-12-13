import { Slot } from "@radix-ui/react-slot";
import type { ComponentPropsWithRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const badgeVariants = cva(
  "group/badge inline-flex h-badge w-fit shrink-0 items-center justify-center gap-micro overflow-hidden rounded-4xl border border-transparent px-control py-fine text-caption font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[length:var(--sky-indicator)] focus-visible:ring-ring/[var(--sky-alpha-50)] has-data-[icon=inline-end]:pr-tight has-data-[icon=inline-start]:pl-tight aria-invalid:border-destructive aria-invalid:ring-destructive/[var(--sky-alpha-20)] dark:aria-invalid:ring-destructive/[var(--sky-alpha-40)] [&>svg]:pointer-events-none [&>svg]:size-inline!", {
  variants: { variant: {
    default: "bg-primary text-primary-foreground [a]:hover:bg-primary/[var(--sky-alpha-80)]",
    secondary: "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/[var(--sky-alpha-80)]",
    destructive: "bg-destructive/[var(--sky-alpha-10)] text-destructive focus-visible:ring-destructive/[var(--sky-alpha-20)] dark:bg-destructive/[var(--sky-alpha-20)] dark:focus-visible:ring-destructive/[var(--sky-alpha-40)] [a]:hover:bg-destructive/[var(--sky-alpha-20)]",
    success: "bg-success text-success-foreground",
    warning: "bg-warning text-warning-foreground",
    info: "bg-info text-info-foreground",
    soft: "bg-secondary text-primary",
    ghost: "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/[var(--sky-alpha-50)]",
    link: "text-primary underline-offset-(--sky-space-xs) hover:underline",
    outline: "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
  }, shape: { default: "", pill: "rounded-capsule" } }, defaultVariants: { variant: "default" },
});
export type BadgeProps = ComponentPropsWithRef<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean };
export function Badge({ asChild, className, variant, shape, ...props }: BadgeProps) {
  const Tag = asChild ? Slot : "span";
  return <Tag data-slot="badge" className={cn(badgeVariants({ variant, shape }), className)} {...props} />;
}
