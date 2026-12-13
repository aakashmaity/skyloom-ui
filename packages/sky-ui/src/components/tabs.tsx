"use client";

import type { ComponentPropsWithRef } from "react";
import * as Primitive from "@radix-ui/react-tabs";
import { tabsListVariants } from "./tabs-parts";
import { cn } from "../lib/utils";

export function Tabs({ className, orientation="horizontal", ...props }: ComponentPropsWithRef<typeof Primitive.Root>) {return <Primitive.Root data-slot="tabs" orientation={orientation} className={cn("group/tabs flex gap-control data-[orientation=horizontal]:flex-col min-w-0", className)} {...props}/>;}
export function TabsList({ className, variant = "default", ...props }: ComponentPropsWithRef<typeof Primitive.List> & { variant?: "default" | "line" | "outline" }) {
  return <Primitive.List data-slot="tabs-list" data-variant={variant} className={cn(tabsListVariants({variant:variant==="outline"?"default":variant}), "max-w-full",variant==="outline" && "border bg-transparent",className)} {...props} />;
}
export function TabsTrigger({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Trigger>) {
  return <Primitive.Trigger data-slot="tabs-trigger" className={cn("relative inline-flex h-[calc(100%-var(--sky-stroke))] flex-1 items-center justify-center gap-tight rounded-md border border-transparent px-tight py-fine text-label font-medium whitespace-nowrap text-foreground/[var(--sky-alpha-60)] transition-all group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[length:var(--sky-indicator)] focus-visible:ring-ring/[var(--sky-alpha-50)] focus-visible:outline-[length:var(--sky-stroke)] focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-(--sky-opacity-disabled) has-data-[icon=inline-end]:pr-micro has-data-[icon=inline-start]:pl-micro dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-[state=active]:shadow-sm group-data-[variant=line]/tabs-list:data-[state=active]:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-unit group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent data-[state=active]:bg-background data-[state=active]:text-foreground dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/[var(--sky-alpha-30)] dark:data-[state=active]:text-foreground after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[calc(var(--sky-stroke)*-5)] group-data-[orientation=horizontal]/tabs:after:h-fine group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-micro group-data-[orientation=vertical]/tabs:after:w-fine group-data-[variant=line]/tabs-list:data-[state=active]:after:opacity-100", className)} {...props} />;
}
export function TabsContent({ className, ...props }: ComponentPropsWithRef<typeof Primitive.Content>) {
  return <Primitive.Content data-slot="tabs-content" className={cn("sky-tab-panel sky-focus min-w-0 flex-1 text-label outline-none", className)} {...props} />;
}

export { tabsListVariants } from "./tabs-parts";
