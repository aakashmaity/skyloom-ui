import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/utils";
export function Typography({ className, ...props }: ComponentPropsWithRef<"div">) { return <div className={cn("grid gap-stack min-w-0 wrap-anywhere text-body leading-copy", className)} {...props} />; }
export function TypographyH1({ className, ...props }: ComponentPropsWithRef<"h1">) { return <h1 className={cn("font-heading text-4xl tracking-tight font-extrabold leading-title laptop:text-5xl", className)} {...props} />; }
export function TypographyH2({ className, ...props }: ComponentPropsWithRef<"h2">) { return <h2 className={cn("font-heading text-reference-heading font-semibold tracking-tight border-b pb-control", className)} {...props} />; }
export function TypographyP({ className, ...props }: ComponentPropsWithRef<"p">) { return <p className={cn("text-body leading-body", className)} {...props} />; }
export function TypographyMuted({ className, ...props }: ComponentPropsWithRef<"p">) { return <p className={cn("text-label text-muted-foreground", className)} {...props} />; }
export function TypographyH3({className,...props}:ComponentPropsWithRef<"h3">){return <h3 className={cn("font-heading text-2xl font-semibold tracking-tight",className)} {...props}/>;}
export function TypographyH4({className,...props}:ComponentPropsWithRef<"h4">){return <h4 className={cn("font-heading text-title font-semibold tracking-tight",className)} {...props}/>;}
export function TypographyLead({className,...props}:ComponentPropsWithRef<"p">){return <p className={cn("text-title text-muted-foreground",className)} {...props}/>;}
export function TypographySmall({className,...props}:ComponentPropsWithRef<"small">){return <small className={cn("text-label font-medium leading-none",className)} {...props}/>;}
export function TypographyInlineCode({className,...props}:ComponentPropsWithRef<"code">){return <code className={cn("rounded-control bg-muted px-control py-micro font-mono text-label",className)} {...props}/>;}
export function TypographyBlockquote({className,...props}:ComponentPropsWithRef<"blockquote">){return <blockquote className={cn("border-s-[length:var(--sky-focus-width)] ps-field-xs italic text-muted-foreground",className)} {...props}/>;}
export function TypographyList({className,...props}:ComponentPropsWithRef<"ul">){return <ul className={cn("ms-panel list-disc space-y-control",className)} {...props}/>;}
export function TypographyLarge({className,...props}:ComponentPropsWithRef<"div">){return <div className={cn("text-body font-semibold",className)} {...props}/>;}
