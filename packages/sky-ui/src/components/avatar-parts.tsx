"use client"
import * as React from "react"
import { cn } from "../lib/utils"

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute right-0 bottom-0 z-(--sky-layer-local) inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground bg-blend-color ring-[length:var(--sky-focus-width)] ring-background select-none",
        "group-data-[size=sm]/avatar:size-control group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-action group-data-[size=default]/avatar:[&>svg]:size-control",
        "group-data-[size=lg]/avatar:size-inline group-data-[size=lg]/avatar:[&>svg]:size-control",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-control *:data-[slot=avatar]:ring-[length:var(--sky-focus-width)] *:data-[slot=avatar]:ring-background",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-field shrink-0 items-center justify-center rounded-full bg-muted text-label text-muted-foreground ring-[length:var(--sky-focus-width)] ring-background group-has-data-[size=lg]/avatar-group:size-row group-has-data-[size=sm]/avatar-group:size-field-xs [&>svg]:size-unit group-has-data-[size=lg]/avatar-group:[&>svg]:size-badge group-has-data-[size=sm]/avatar-group:[&>svg]:size-inline",
        className
      )}
      {...props}
    />
  )
}

export { AvatarGroup, AvatarGroupCount, AvatarBadge }
