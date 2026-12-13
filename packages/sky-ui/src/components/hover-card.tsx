"use client"
import { tokenDefaults } from "../generated/tokens";
import * as React from "react"
import { cn } from "../lib/utils"
import * as HoverCardPrimitive from "@radix-ui/react-hover-card"

function HoverCard({
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Root>) {
  return <HoverCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Trigger>) {
  return (
    <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />
  )
}

function HoverCardContent({
  className,
  align = "center",
  sideOffset = tokenDefaults.spacePopover,
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Content>) {
  return (
    <HoverCardPrimitive.Portal data-slot="hover-card-portal">
      <HoverCardPrimitive.Content
        data-slot="hover-card-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-(--sky-layer-modal) w-sidebar origin-(--radix-hover-card-content-transform-origin) rounded-lg bg-popover p-action text-label text-popover-foreground shadow-md ring-[length:var(--sky-stroke)] ring-foreground/[var(--sky-alpha-10)] outline-hidden duration-quick data-[side=bottom]:slide-in-from-top-control data-[side=left]:slide-in-from-right-control data-[side=right]:slide-in-from-left-control data-[side=top]:slide-in-from-bottom-control data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
          className
        )}
        {...props}
      />
    </HoverCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
