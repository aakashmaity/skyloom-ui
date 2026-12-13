import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/utils";
import { MessageRow } from "./message-parts";

export type MessageProps = ComponentPropsWithRef<"article"> & { from?: "user" | "assistant" | "system"; align?: "start" | "end"; variant?: "bubble" | "plain" | "outline" | "soft" };

export function Message({ className, from, align, variant = "bubble", ...props }: MessageProps) {
  if (!from) return <MessageRow align={align} className={className} {...props as ComponentPropsWithRef<typeof MessageRow>} />;
  return <article data-slot="message" data-align={align ?? (from === "user" ? "end" : "start")} aria-label={from === "user" ? "You" : from === "assistant" ? "Assistant" : "System"} data-from={from} className={cn("group/message grid min-w-0 w-fit max-w-full gap-control text-label", (align ?? (from === "user" ? "end" : "start")) === "end" ? "ms-auto" : "me-auto", variant === "bubble" && from === "user" && "max-w-[80%] rounded-3xl bg-muted px-inline py-action", variant === "outline" && "rounded-xl p-inline sky-border border-border bg-card text-card-foreground", variant === "soft" && "rounded-xl p-inline bg-secondary text-secondary-foreground", className)} {...props} />;
}
export function MessageContent({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div data-slot="message-content" className={cn("flex w-full min-w-0 flex-col gap-action wrap-break-word group-data-[align=end]/message:*:data-slot:self-end whitespace-pre-wrap wrap-anywhere text-label leading-relaxed", className)} {...props} />;
}
export function MessageActions({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div data-slot="message-actions" role="group" aria-label="Message actions" className={cn("flex flex-wrap gap-control", className)} {...props} />;
}

export { MessageGroup, MessageAvatar, MessageFooter, MessageHeader, MessageRow } from "./message-parts";
