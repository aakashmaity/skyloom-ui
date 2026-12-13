import * as React from "react"
import { DOTS_THREE } from "../imageConfig";
import { cn } from "../lib/utils"

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn(
        "flex size-badge items-center justify-center [&>svg]:size-unit",
        className
      )}
      {...props}
    >
      <DOTS_THREE aria-hidden="true" />
      <span className="sr-only">More</span>
    </span>
  )
}

export { BreadcrumbEllipsis }
