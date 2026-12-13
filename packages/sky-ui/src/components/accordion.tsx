"use client";

import type { ComponentPropsWithRef } from "react";
import * as Primitive from "@radix-ui/react-accordion";
import { cn } from "../lib/utils";
import { CARET } from "../imageConfig";

export function Accordion({className, ...props}: ComponentPropsWithRef<typeof Primitive.Root>) { return <Primitive.Root data-slot="accordion" className={cn("flex w-full flex-col", className)} {...props}/>; }
export function AccordionItem({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Item>) {
  return <Primitive.Item data-slot="accordion-item" className={cn("border-b last:border-b-0", className)} {...props} />;
}
export function AccordionTrigger({ className, children, ...props }: ComponentPropsWithRef<typeof Primitive.Trigger>) {
  return <Primitive.Header className="flex"><Primitive.Trigger data-slot="accordion-trigger" className={cn("group/accordion-trigger relative flex flex-1 items-center justify-between rounded-lg border border-transparent py-action text-start text-label font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-[length:var(--sky-indicator)] focus-visible:ring-ring/[var(--sky-alpha-50)] focus-visible:after:border-ring disabled:pointer-events-none disabled:opacity-(--sky-opacity-disabled) **:data-[slot=accordion-trigger-icon]:ml-auto **:data-[slot=accordion-trigger-icon]:size-unit **:data-[slot=accordion-trigger-icon]:text-muted-foreground sky-disclosure gap-control", className)} {...props}>
    {children}<CARET data-slot="accordion-trigger-icon" className="sky-disclosure-icon ms-auto shrink-0 text-muted-foreground" />
  </Primitive.Trigger></Primitive.Header>;
}
export function AccordionContent({ children, className, ...props }: ComponentPropsWithRef<typeof Primitive.Content>) {
  return <Primitive.Content data-slot="accordion-content" className="overflow-hidden text-label data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up" {...props}><div className={cn("pt-0 pb-action [&_a]:underline [&_a]:underline-offset-(--sky-indicator) [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-unit",className)}>{children}</div></Primitive.Content>;
}
