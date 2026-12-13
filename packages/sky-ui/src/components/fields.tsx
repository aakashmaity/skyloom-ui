import type { ComponentPropsWithRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { CHECK, MINUS } from "../imageConfig";
import { cn } from "../lib/utils";

const fieldClass = "h-field w-full min-w-0 rounded-lg border border-input bg-transparent px-action py-micro text-body transition-colors outline-none file:inline-flex file:h-field-xs file:border-0 file:bg-transparent file:text-label file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[length:var(--sky-indicator)] focus-visible:ring-ring/[var(--sky-alpha-50)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/[var(--sky-alpha-50)] disabled:opacity-(--sky-opacity-disabled) aria-invalid:border-destructive aria-invalid:ring-[length:var(--sky-indicator)] aria-invalid:ring-destructive/[var(--sky-alpha-20)] tablet:text-label dark:bg-input/[var(--sky-alpha-30)] dark:disabled:bg-input/[var(--sky-alpha-80)] dark:aria-invalid:border-destructive/[var(--sky-alpha-50)] dark:aria-invalid:ring-destructive/[var(--sky-alpha-40)]";
const fieldStyleVariants = cva("", {
  variants: { variant: { default: "", filled: "border-transparent bg-muted dark:bg-muted", classic: "bg-card shadow-raised", gradient: "sky-gradient-border", underline: "rounded-none border-transparent border-b-input bg-transparent", soft: "border-transparent dark:bg-secondary bg-secondary text-secondary-foreground" } },
  defaultVariants: { variant: "default" },
});
export const fieldVariants = (props?: Parameters<typeof fieldStyleVariants>[0]) => cn(fieldClass, fieldStyleVariants(props));
const textareaClass = "flex field-sizing-content min-h-toolbar w-full rounded-lg border border-input bg-transparent px-action py-control text-body transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[length:var(--sky-indicator)] focus-visible:ring-ring/[var(--sky-alpha-50)] disabled:cursor-not-allowed disabled:bg-input/[var(--sky-alpha-50)] disabled:opacity-(--sky-opacity-disabled) aria-invalid:border-destructive aria-invalid:ring-[length:var(--sky-indicator)] aria-invalid:ring-destructive/[var(--sky-alpha-20)] tablet:text-label dark:bg-input/[var(--sky-alpha-30)] dark:disabled:bg-input/[var(--sky-alpha-80)] dark:aria-invalid:border-destructive/[var(--sky-alpha-50)] dark:aria-invalid:ring-destructive/[var(--sky-alpha-40)]";
export type InputProps = ComponentPropsWithRef<"input"> & VariantProps<typeof fieldVariants>;
export type TextareaProps = ComponentPropsWithRef<"textarea"> & VariantProps<typeof fieldVariants>;

export function Input({ className, variant, ...props }: InputProps) {
  return <input data-slot="input" className={cn(fieldVariants({ variant }), className)} {...props} />;
}
export function Textarea({ className, variant, ...props }: TextareaProps) {
  return <textarea data-slot="textarea" className={cn(textareaClass, fieldStyleVariants({ variant }), className)} {...props} />;
}
export function Label({ className, ...props }: ComponentPropsWithRef<"label">) {
  return <label data-slot="label" className={cn("flex items-center gap-control text-label leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-(--sky-opacity-disabled) peer-disabled:cursor-not-allowed peer-disabled:opacity-(--sky-opacity-disabled)", className)} {...props} />;
}
export function Checkbox({ className, ...props }: Omit<ComponentPropsWithRef<"input">, "type">) {
  return <span className="relative inline-flex shrink-0 items-center justify-center">
    <input data-slot="checkbox" type="checkbox" className={cn("peer size-choice shrink-0 appearance-none rounded-[var(--sky-space-xs)] border border-input bg-transparent shadow-xs outline-none checked:border-primary checked:bg-primary focus-visible:border-ring focus-visible:ring-[length:var(--sky-indicator)] focus-visible:ring-ring/[var(--sky-alpha-50)] disabled:cursor-not-allowed disabled:opacity-(--sky-opacity-disabled) aria-invalid:border-destructive dark:bg-input/[var(--sky-alpha-30)] dark:checked:bg-primary", className)} {...props} />
    <CHECK variant="bold" className="pointer-events-none absolute hidden size-inline text-primary-foreground peer-checked:block peer-indeterminate:hidden" />
    <MINUS variant="bold" className="pointer-events-none absolute hidden size-inline text-foreground peer-indeterminate:block" />
  </span>;
}
