import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/utils";
import { CARET_RIGHT } from "../imageConfig";
export function Breadcrumb(props: ComponentPropsWithRef<"nav">) { return <nav aria-label="Breadcrumb" {...props} />; }
export function BreadcrumbList({ className, ...props }: ComponentPropsWithRef<"ol">) { return <ol data-slot="breadcrumb-list" className={cn("flex flex-wrap items-center gap-tight text-label wrap-break-word text-muted-foreground", className)} {...props} />; }
export function BreadcrumbItem({ className, ...props }: ComponentPropsWithRef<"li">) { return <li data-slot="breadcrumb-item" className={cn("inline-flex items-center gap-micro", className)} {...props} />; }
export function BreadcrumbLink({ className, ...props }: ComponentPropsWithRef<"a">) { return <a data-slot="breadcrumb-link" className={cn("transition-colors hover:text-foreground sky-focus", className)} {...props} />; }
export function BreadcrumbPage({ className, ...props }: ComponentPropsWithRef<"span">) { return <span aria-current="page" data-slot="breadcrumb-page" className={cn("font-normal text-foreground", className)} {...props} />; }
export function BreadcrumbSeparator({ children = <CARET_RIGHT className="rtl:rotate-180" />, className, ...props }: ComponentPropsWithRef<"li">) { return <li aria-hidden="true" role="presentation" data-slot="breadcrumb-separator" className={cn("inline-flex items-center [&>svg]:size-glyph-sm", className)} {...props}>{children}</li>; }

export { BreadcrumbEllipsis } from "./breadcrumb-parts";
