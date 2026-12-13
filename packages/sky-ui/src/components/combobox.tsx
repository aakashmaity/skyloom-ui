"use client";

import { useId, useRef, useState, type ComponentPropsWithRef } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Button } from "./button";
import { Input } from "./fields";
import { CARET, CHECK } from "../imageConfig";
import { cn } from "../lib/utils";
import { Combobox as BaseCombobox } from "@base-ui/react";

export type ComboboxOption = { value: string; label: string; keywords?: readonly string[]; disabled?: boolean };
export type ComboboxProps = Omit<ComponentPropsWithRef<"button">, "value" | "defaultValue" | "onChange" | "children"> & {
  options: readonly ComboboxOption[]; value?: string; defaultValue?: string;
  onValueChange?: (value: string) => void; label: string; placeholder?: string;
  searchPlaceholder?: string; emptyLabel?: string; variant?: "outline" | "soft";
};
export function Combobox(props: ComboboxProps): React.ReactElement;
export function Combobox<Value, Multiple extends boolean | undefined = false>(props: BaseCombobox.Root.Props<Value, Multiple>): React.ReactElement;
export function Combobox<Value, Multiple extends boolean | undefined = false>(props: ComboboxProps | BaseCombobox.Root.Props<Value, Multiple>) {
  return "options" in props ? <SelectCombobox {...props} /> : <BaseCombobox.Root {...props} />;
}
function SelectCombobox({ options, value, defaultValue = "", onValueChange, label, placeholder = "Select an option", searchPlaceholder = "Search options", emptyLabel = "No matching options", variant = "outline", disabled, name, className, ...props }: ComboboxProps) {
  const [internal, setInternal] = useState(defaultValue);
  const selected = value ?? internal;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>();
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const filtered = options.filter(option => `${option.label} ${option.keywords?.join(" ") ?? ""}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
  const enabled = filtered.filter(option => !option.disabled);
  const current = enabled.find(option => option.value === active) ?? enabled[0];
  function choose(option: ComboboxOption) {
    if (option.disabled || disabled) return;
    if (value === undefined) setInternal(option.value);
    onValueChange?.(option.value);
    setOpen(false);
  }
  return <>
    {name && <input type="hidden" name={name} value={selected} disabled={disabled} />}
    <Popover open={open && !disabled} onOpenChange={next => { setOpen(next); if (next) { setQuery(""); setActive(selected); } }}>
      <PopoverTrigger asChild><Button {...props} disabled={disabled} variant={variant} className={cn("w-full justify-between text-start", className)} aria-label={`${label}: ${options.find(option => option.value === selected)?.label ?? placeholder}`}>
        <span className="min-w-0 truncate">{options.find(option => option.value === selected)?.label ?? placeholder}</span><CARET className="shrink-0" />
      </Button></PopoverTrigger>
      <PopoverContent align="start" className="grid gap-control" onOpenAutoFocus={event => { event.preventDefault(); input.current?.focus(); }}>
        <Input ref={input} role="combobox" aria-label={label} aria-expanded={open} aria-autocomplete="list" aria-controls={`${id}-list`} aria-activedescendant={current ? `${id}-${options.indexOf(current)}` : undefined} placeholder={searchPlaceholder} value={query}
          onChange={event => { setQuery(event.target.value); setActive(undefined); }}
          onKeyDown={event => {
            if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
            if (event.key === "Enter") { event.preventDefault(); if (current) choose(current); }
            if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key) && enabled.length) {
              event.preventDefault();
              const index = current ? enabled.indexOf(current) : 0;
              const next = event.key === "Home" ? 0 : event.key === "End" ? enabled.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + enabled.length) % enabled.length;
              setActive(enabled[next].value);
              document.getElementById(`${id}-${options.indexOf(enabled[next])}`)?.scrollIntoView({ block: "nearest" });
            }
          }} />
        <div id={`${id}-list`} role="listbox" aria-label={label} className="max-h-preview-wide overflow-y-auto">
          {filtered.map(option => <div key={option.value} id={`${id}-${options.indexOf(option)}`} role="option" aria-selected={selected === option.value} aria-disabled={option.disabled || undefined}
            className={cn("flex cursor-pointer items-center justify-between gap-control rounded-md px-control py-tight text-label wrap-anywhere", current === option && "bg-accent text-accent-foreground", option.disabled && "sky-disabled")}
            onPointerMove={() => { if (!option.disabled) setActive(option.value); }} onPointerDown={event => event.preventDefault()} onClick={() => choose(option)}>
            {option.label}{selected === option.value && <CHECK className="shrink-0" />}
          </div>)}
        </div>
        {!filtered.length && <p role="status" className="p-inline text-label text-muted-foreground">{emptyLabel}</p>}
      </PopoverContent>
    </Popover>
  </>;
}

export { ComboboxInput, ComboboxContent, ComboboxList, ComboboxItem, ComboboxGroup, ComboboxLabel, ComboboxCollection, ComboboxEmpty, ComboboxSeparator, ComboboxChips, ComboboxChip, ComboboxChipsInput, ComboboxTrigger, ComboboxValue, useComboboxAnchor, ComboboxRoot } from "./combobox-parts";
