import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/utils"
import * as Slot from "@radix-ui/react-slot"
import { Button } from "./button"

const attachmentVariants = cva(
  "group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded-xl border bg-card text-card-foreground transition-colors focus-within:ring-[length:var(--sky-stroke)] focus-within:ring-ring/[var(--sky-alpha-50)] has-[>a,>button]:hover:bg-muted/[var(--sky-alpha-50)] data-[state=error]:border-destructive/[var(--sky-alpha-30)] data-[state=idle]:border-dashed",
  {
    variants: {
      size: {
        default:
          "gap-control text-label has-data-[slot=attachment-content]:px-action has-data-[slot=attachment-content]:py-control has-data-[slot=attachment-media]:p-control",
        sm: "gap-action text-caption has-data-[slot=attachment-content]:px-control has-data-[slot=attachment-content]:py-tight has-data-[slot=attachment-media]:p-tight",
        xs: "gap-tight rounded-lg text-caption has-data-[slot=attachment-content]:px-tight has-data-[slot=attachment-content]:py-micro has-data-[slot=attachment-media]:p-micro",
      },
      orientation: {
        horizontal: "min-w-menu-lg items-center",
        vertical: "w-menu-short flex-col has-data-[slot=attachment-content]:w-menu-medium",
      },
    },
  }
)

function Attachment({
  className,
  state = "done",
  size = "default",
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof attachmentVariants> & {
    state?: "idle" | "uploading" | "processing" | "error" | "done"
  }) {
  return (
    <div
      data-slot="attachment"
      data-state={state}
      data-size={size}
      data-orientation={orientation}
      className={cn(attachmentVariants({ size, orientation }), className)}
      {...props}
    />
  )
}

const attachmentMediaVariants = cva(
  "relative flex aspect-square w-row shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-foreground group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:w-field group-data-[size=xs]/attachment:w-field-sm group-data-[size=xs]/attachment:rounded-md group-data-[state=error]/attachment:bg-destructive/[var(--sky-alpha-10)] group-data-[state=error]/attachment:text-destructive group-data-[orientation=vertical]/attachment:*:data-[slot=spinner]:size-field-xs! [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-unit group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-field-xs group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-glyph-sm",
  {
    variants: {
      variant: {
        icon: "",
        image:
          "opacity-(--sky-opacity-muted) group-data-[state=done]/attachment:opacity-100 group-data-[state=idle]/attachment:opacity-100 *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "icon",
    },
  }
)

function AttachmentMedia({
  className,
  variant = "icon",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof attachmentMediaVariants>) {
  return (
    <div
      data-slot="attachment-media"
      data-variant={variant}
      className={cn(attachmentMediaVariants({ variant }), className)}
      {...props}
    />
  )
}

function AttachmentContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-content"
      className={cn(
        "max-w-full min-w-0 flex-1 leading-tight group-data-[orientation=vertical]/attachment:px-micro",
        className
      )}
      {...props}
    />
  )
}

function AttachmentTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-title"
      className={cn(
        "block max-w-full min-w-0 truncate font-medium group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer",
        className
      )}
      {...props}
    />
  )
}

function AttachmentDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-description"
      className={cn(
        "mt-fine block min-w-0 truncate text-caption text-muted-foreground group-data-[state=error]/attachment:text-destructive/[var(--sky-alpha-80)]",
        "max-w-full",
        className
      )}
      {...props}
    />
  )
}

function AttachmentActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-actions"
      className={cn(
        "relative z-(--sky-layer-sticky) flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-inline group-data-[orientation=vertical]/attachment:right-inline group-data-[orientation=vertical]/attachment:gap-micro",
        className
      )}
      {...props}
    />
  )
}

function AttachmentAction({
  className,
  variant,
  size = "icon-xs",
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="attachment-action"
      variant={variant ?? "ghost"}
      size={size}
      className={cn(className)}
      {...props}
    />
  )
}

function AttachmentTrigger({
  className,
  asChild = false,
  type,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="attachment-trigger"
      type={asChild ? undefined : (type ?? "button")}
      className={cn("absolute inset-0 z-(--sky-layer-local) outline-none", className)}
      {...props}
    />
  )
}

function AttachmentGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-group"
      className={cn(
        "flex min-w-0 scroll-fade-x snap-x snap-mandatory scroll-px-micro scrollbar-none gap-inline overflow-x-auto overscroll-x-contain py-micro *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start",
        className
      )}
      {...props}
    />
  )
}

export { Attachment as AttachmentFrame,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
  AttachmentTrigger,
}
