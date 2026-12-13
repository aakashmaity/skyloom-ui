"use client"
import * as React from "react"
import { CARET, CARET_UP } from "../imageConfig";
import { cn } from "../lib/utils"
import * as SelectPrimitive from "@radix-ui/react-select"

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-micro my-micro h-hairline bg-border", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "z-(--sky-layer-local) flex cursor-default items-center justify-center bg-popover py-micro [&_svg:not([class*='size-'])]:size-unit",
        className
      )}
      {...props}
    >
      <CARET_UP aria-hidden="true" />
    </SelectPrimitive.ScrollUpButton>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "z-(--sky-layer-local) flex cursor-default items-center justify-center bg-popover py-micro [&_svg:not([class*='size-'])]:size-unit",
        className
      )}
      {...props}
    >
      <CARET aria-hidden="true" />
    </SelectPrimitive.ScrollDownButton>
  )
}

export { SelectScrollDownButton, SelectScrollUpButton, SelectSeparator }
