"use client";

import { useId, useRef, type ComponentPropsWithRef, type FormEvent, type ReactNode } from "react";
import { Button } from "./button";
import { InputGroup, InputGroupAddon, InputGroupTextarea } from "./input-group";
import { Label, type TextareaProps } from "./fields";
import { ARROW_UP, SQUARE } from "../imageConfig";
import { cn } from "../lib/utils";

export type PromptInputProps = Omit<ComponentPropsWithRef<"form">, "onSubmit" | "children"> & {
  value: string;
  onValueChange: (value: string) => void;
  onSubmit: (value: string, event: FormEvent<HTMLFormElement>) => void;
  onStop?: () => void;
  status?: "ready" | "submitted" | "streaming" | "error";
  disabled?: boolean;
  label?: string;
  submitLabel?: string;
  stopLabel?: string;
  tools?: ReactNode;
  attachments?: ReactNode;
  allowEmptySubmit?: boolean;
  variant?: "default" | "classic" | "modern";
  textareaProps?: Omit<TextareaProps, "value" | "defaultValue" | "onChange" | "disabled" | "children">;
};

export function PromptInput({ className, value, onValueChange, onSubmit, onStop, status = "ready", disabled = false, label = "Message", submitLabel = "Send message", stopLabel = "Stop response", tools, attachments, allowEmptySubmit = false, variant = "default", textareaProps, ...props }: PromptInputProps) {
  const generatedId = useId();
  const composing = useRef(false);
  const busy = status === "submitted" || status === "streaming";
  const { id = generatedId, className: textareaClassName, onKeyDown, onCompositionStart, onCompositionEnd, ...inputProps } = textareaProps ?? {};

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (disabled || busy || (!allowEmptySubmit && !value.trim())) return;
    onSubmit(value.trim(), event);
  }

  return <form className={cn("w-full min-w-0",className)} {...props} onSubmit={submit}>
    <fieldset disabled={disabled} className="grid min-w-0 gap-control">
      <InputGroup className={cn("h-auto flex-col items-stretch rounded-2xl", variant === "classic" && "rounded-lg shadow-sm", variant === "modern" && "rounded-3xl bg-muted")}>
      {attachments && <InputGroupAddon align="block-start">{attachments}</InputGroupAddon>}
      <Label htmlFor={id} className="sr-only">{label}</Label>
      <InputGroupTextarea className={cn("min-h-toolbar max-h-preview-wide w-full flex-auto resize-none border-0 bg-transparent px-inline py-action shadow-none focus-visible:ring-0 dark:bg-transparent",textareaClassName)} placeholder="Write a message…" {...inputProps} id={id} value={value} onChange={event => onValueChange(event.target.value)}
        onCompositionStart={event => { composing.current = true; onCompositionStart?.(event); }}
        onCompositionEnd={event => { composing.current = false; onCompositionEnd?.(event); }}
        onKeyDown={event => {
          onKeyDown?.(event);
          if (!event.defaultPrevented && event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing && event.nativeEvent.keyCode !== 229 && !composing.current) {
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
          }
        }} />
      <InputGroupAddon align="block-end" className="flex-wrap justify-between gap-control">
        <div className="flex min-w-0 flex-wrap items-center gap-control">{tools}</div>
        {busy ? <Button aria-label={stopLabel} size="icon-sm" shape="pill" disabled={disabled || !onStop} onClick={onStop}><SQUARE variant="filled" aria-hidden="true" className="size-inline"/></Button>
          : <Button type="submit" aria-label={submitLabel} size="icon-sm" shape="pill" disabled={disabled || (!allowEmptySubmit && !value.trim())}><ARROW_UP aria-hidden="true"/></Button>}
      </InputGroupAddon>
      </InputGroup>
    </fieldset>
  </form>;
}
