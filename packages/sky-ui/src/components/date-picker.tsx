"use client";
import { useState, type ComponentProps } from "react";
import { CALENDAR } from "../imageConfig";
import { Calendar } from "./calendar";
import { Popover, PopoverTrigger, PopoverContent } from "./popover";
import { Button } from "./button";
import { cn } from "../lib/utils";
export type DatePickerProps = {
  value?: Date; defaultValue?: Date; onValueChange?: (value: Date | undefined) => void;
  label: string; placeholder?: string; disabled?: boolean; name?: string; className?: string;
  calendarProps?: Omit<ComponentProps<typeof Calendar>, "mode" | "selected" | "onSelect">;
  formatDate?: (value: Date) => string;
};
export function DatePicker(props: DatePickerProps) {
  const controlled = 'value' in props;
  const { value, defaultValue, onValueChange, label, placeholder = "Pick a date", disabled, name, className, calendarProps, formatDate = date => date.toLocaleDateString("en-US", { dateStyle: "long" }) } = props;
  const [internal, setInternal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const selected = controlled ? value : internal;
  const valid = selected && !Number.isNaN(selected.getTime()) ? selected : undefined;
  const formValue = valid ? `${valid.getFullYear()}-${String(valid.getMonth() + 1).padStart(2, "0")}-${String(valid.getDate()).padStart(2, "0")}` : "";
  return <>{name && <input type="hidden" name={name} value={formValue} disabled={disabled} />}<Popover open={open} onOpenChange={setOpen}>
    <PopoverTrigger asChild><Button variant="outline" disabled={disabled} className={cn("w-full justify-start", className)} aria-label={`${label}: ${valid ? formatDate(valid) : placeholder}`}><CALENDAR className="size-icon" aria-hidden="true" />{valid ? formatDate(valid) : placeholder}</Button></PopoverTrigger>
    <PopoverContent align="start" className="w-fit max-w-full overflow-auto p-0"><Calendar {...calendarProps} mode="single" selected={valid} defaultMonth={valid ?? calendarProps?.defaultMonth} autoFocus onSelect={date => { if (!controlled) setInternal(date); onValueChange?.(date); setOpen(false); }} /></PopoverContent>
  </Popover></>;
}
