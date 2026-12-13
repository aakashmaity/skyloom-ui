import type { ComponentPropsWithRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const cardVariants = cva("group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-label text-card-foreground ring-[length:var(--sky-stroke)] ring-foreground/[var(--sky-alpha-10)] [--card-spacing:var(--sky-space-lg)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:var(--sky-space-inline)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl min-w-0", {
  variants: { variant: {
    default: "",
    outline: "border border-border ring-0",
    soft: "border-transparent bg-muted text-foreground shadow-none",
    classic: "rounded-control border-input shadow-raised",
    modern: "rounded-modal shadow-none",
    elevated: "shadow-floating",
    dashed: "border ring-0 border-dashed shadow-none",
    accent: "border ring-0 border-primary bg-accent text-accent-foreground shadow-none",
  } }, defaultVariants: { variant: "default" },
});
export type CardProps = ComponentPropsWithRef<"div"> & VariantProps<typeof cardVariants> & { size?: "default" | "sm" };

export function Card({ className, variant, size = "default", ...props }: CardProps) {
  return <div data-slot="card" data-size={size} className={cn(cardVariants({ variant }), className)} {...props} />;
}
export function CardHeader({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div data-slot="card-header" className={cn("group/card-header @container/card-header grid auto-rows-min items-start gap-micro rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)", className)} {...props} />;
}
export function CardTitle({ className, ...props }: ComponentPropsWithRef<"h2">) {
  return <h2 data-slot="card-title" className={cn("font-heading text-body leading-snug font-medium group-data-[size=sm]/card:text-label wrap-break-word", className)} {...props} />;
}
export function CardDescription({ className, ...props }: ComponentPropsWithRef<"p">) {
  return <p data-slot="card-description" className={cn("text-label text-muted-foreground", className)} {...props} />;
}
export function CardContent({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div data-slot="card-content" className={cn("px-(--card-spacing)", className)} {...props} />;
}
export function CardFooter({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div data-slot="card-footer" className={cn("flex items-center rounded-b-xl border-t bg-muted/[var(--sky-alpha-50)] p-(--card-spacing) gap-control flex-wrap", className)} {...props} />;
}

export { CardAction } from "./card-parts";
