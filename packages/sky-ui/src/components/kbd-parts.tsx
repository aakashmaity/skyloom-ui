import { cn } from "../lib/utils"

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-micro", className)}
      {...props}
    />
  )
}

export { KbdGroup }
