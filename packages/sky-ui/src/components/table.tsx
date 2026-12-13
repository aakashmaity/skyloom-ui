import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/utils";
export function Table({ className, ...props }: ComponentPropsWithRef<"table">) {
  return <div data-slot="table-container" className="relative w-full overflow-x-auto"><table data-slot="table" className={cn("w-full caption-bottom text-label", className)} {...props} /></div>;
}
export function TableHeader(props: ComponentPropsWithRef<"thead">) { return <thead data-slot="table-header" {...props} />; }
export function TableBody(props: ComponentPropsWithRef<"tbody">) { return <tbody data-slot="table-body" {...props} />; }
export function TableFooter({ className, ...props }: ComponentPropsWithRef<"tfoot">) { return <tfoot data-slot="table-footer" className={cn("border-t bg-muted/[var(--sky-alpha-50)] font-medium [&>tr]:last:border-b-0", className)} {...props} />; }
export function TableRow({ className, ...props }: ComponentPropsWithRef<"tr">) { return <tr data-slot="table-row" className={cn("border-b transition-colors hover:bg-muted/[var(--sky-alpha-50)] has-aria-expanded:bg-muted/[var(--sky-alpha-50)] data-[state=selected]:bg-muted", className)} {...props} />; }
export function TableHead({ className, scope = "col", ...props }: ComponentPropsWithRef<"th">) { return <th scope={scope} data-slot="table-head" className={cn("h-row px-control text-start align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0", className)} {...props} />; }
export function TableCell({ className, ...props }: ComponentPropsWithRef<"td">) { return <td data-slot="table-cell" className={cn("p-control align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0", className)} {...props} />; }
export function TableCaption({ className, ...props }: ComponentPropsWithRef<"caption">) { return <caption data-slot="table-caption" className={cn("mt-unit text-label text-muted-foreground", className)} {...props} />; }
