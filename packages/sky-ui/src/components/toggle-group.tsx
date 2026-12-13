"use client";
import { createContext, useContext, type ComponentPropsWithRef } from "react";
import * as Primitive from "@radix-ui/react-toggle-group";
import { toggleVariants } from "./toggle";
import { type ButtonProps } from "./button";
import { cn } from "../lib/utils";
type Options = Pick<ButtonProps, "size"> & { spacing?:number; variant?: "default" | "outline" | "soft" };
const ToggleStyle = createContext<Options>({ variant: "default", size: "default" });
export function ToggleGroup({ className, spacing=0, style, orientation="horizontal", variant = "default", size = "default", children, ...props }: ComponentPropsWithRef<typeof Primitive.Root> & Options) {
  return <ToggleStyle.Provider value={{ variant, size, spacing }}><Primitive.Root data-slot="toggle-group" data-spacing={spacing} data-size={size} orientation={orientation} style={{"--gap":spacing,...style} as React.CSSProperties} className={cn("group/toggle-group flex w-fit flex-row items-center gap-[calc(var(--sky-space-xs)*var(--gap))] rounded-lg data-[size=sm]:rounded-md data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch", className)} {...props}>{children}</Primitive.Root></ToggleStyle.Provider>;
}
export function ToggleGroupItem({ className, variant, size, spacing, ...props }: ComponentPropsWithRef<typeof Primitive.Item> & Options) {
  const group = useContext(ToggleStyle);
  const selectedVariant = variant ?? group.variant;
  return <Primitive.Item data-slot="toggle-group-item" data-spacing={spacing ?? group.spacing} data-variant={selectedVariant} className={cn(toggleVariants({variant: selectedVariant, size: size ?? group.size}), "shrink-0 group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-control focus:z-(--sky-layer-local) focus-visible:z-(--sky-layer-local) group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pr-tight group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:pl-tight group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:first:rounded-l-lg group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:first:rounded-t-lg group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:last:rounded-r-lg group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:last:rounded-b-lg group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:data-[variant=outline]:border-l-0 group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-l group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t", className)} {...props} />;
}
