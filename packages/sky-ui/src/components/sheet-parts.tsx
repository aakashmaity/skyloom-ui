"use client"
import * as React from "react"
import { cn } from "../lib/utils"

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-fine p-unit", className)}
      {...props}
    />
  )
}

export { SheetHeader }
