import * as React from "react"
import { cn } from "../lib/utils"

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-control right-control", className)}
      {...props}
    />
  )
}

export { AlertAction }
