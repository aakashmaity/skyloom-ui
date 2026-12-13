import type { ComponentPropsWithRef } from "react";
import type { VariantProps } from "class-variance-authority";
import { CARET } from "../imageConfig";
import { fieldVariants } from "./fields";
import { cn } from "../lib/utils";

export type NativeSelectProps = ComponentPropsWithRef<"select"> & VariantProps<typeof fieldVariants>;
export function NativeSelect({ variant, className, ...props }: NativeSelectProps) {
  return <div data-slot="native-select-wrapper" className="group/native-select relative w-fit has-[select:disabled]:opacity-(--sky-opacity-disabled) max-w-full has-[.w-full]:w-full">
    <select data-slot="native-select" className={cn(fieldVariants({ variant }), "h-field w-full min-w-0 appearance-none rounded-lg border border-input bg-transparent py-micro pe-field ps-action text-label transition-colors outline-none select-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[length:var(--sky-indicator)] focus-visible:ring-ring/[var(--sky-alpha-50)] disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:ring-[length:var(--sky-indicator)] aria-invalid:ring-destructive/[var(--sky-alpha-20)] data-[size=sm]:h-field-sm data-[size=sm]:rounded-md data-[size=sm]:py-fine dark:bg-input/[var(--sky-alpha-30)] dark:hover:bg-input/[var(--sky-alpha-50)] dark:aria-invalid:border-destructive/[var(--sky-alpha-50)] dark:aria-invalid:ring-destructive/[var(--sky-alpha-40)]",variant==="filled" && "bg-muted dark:bg-muted",variant==="soft" && "bg-secondary dark:bg-secondary",className)} {...props} />
    <CARET aria-hidden="true" className="pointer-events-none absolute top-1/2 end-action size-unit -translate-y-1/2 text-muted-foreground select-none" />
  </div>;
}
export function NativeSelectOption(props: ComponentPropsWithRef<"option">) { return <option data-slot="native-select-option" className="bg-[Canvas] text-[CanvasText]" {...props} />; }
export function NativeSelectOptGroup(props: ComponentPropsWithRef<"optgroup">) { return <optgroup data-slot="native-select-optgroup" className="bg-[Canvas] text-[CanvasText]" {...props} />; }
