"use client";
import type { ComponentPropsWithRef } from "react";
import * as Primitive from "@radix-ui/react-avatar";
import { cn } from "../lib/utils";
export function Avatar({ size="default", className, ...props }: ComponentPropsWithRef<typeof Primitive.Root> & {size?: "default" | "sm" | "lg"}) {
  return <Primitive.Root data-slot="avatar" data-size={size} className={cn("group/avatar relative flex size-field shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken data-[size=lg]:size-row data-[size=sm]:size-field-xs dark:after:mix-blend-lighten", className)} {...props} />;
}
export function AvatarImage({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Image>) {
  return <Primitive.Image data-slot="avatar-image" className={cn("aspect-square size-full rounded-full object-cover", className)} {...props} />;
}
export function AvatarFallback({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Fallback>) {
  return <Primitive.Fallback data-slot="avatar-fallback" className={cn("flex size-full items-center justify-center rounded-full bg-muted text-label text-muted-foreground group-data-[size=sm]/avatar:text-caption", className)} {...props} />;
}

export { AvatarGroup, AvatarGroupCount, AvatarBadge } from "./avatar-parts";
