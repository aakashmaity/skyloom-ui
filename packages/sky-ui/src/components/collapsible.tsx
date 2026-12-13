"use client";

import type { ComponentPropsWithRef } from "react";
import * as Primitive from "@radix-ui/react-collapsible";
import { cn } from "../lib/utils";

export function Collapsible(props: ComponentPropsWithRef<typeof Primitive.Root>) { return <Primitive.Root data-slot="collapsible" {...props} />; }
export function CollapsibleTrigger({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Trigger>) {
  return <Primitive.Trigger data-slot="collapsible-trigger" className={cn("sky-focus sky-disabled min-h-touch rounded-control text-start", className)} {...props} />;
}
export function CollapsibleContent({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Content>) {
  return <Primitive.Content data-slot="collapsible-content" className={cn("min-w-0 text-label leading-body", className)} {...props} />;
}
