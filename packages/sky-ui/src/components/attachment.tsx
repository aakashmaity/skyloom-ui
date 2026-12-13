"use client";

import type { ComponentPropsWithRef } from "react";
import { FILE_TEXT, X } from "../imageConfig";
import { AttachmentContent, AttachmentTitle, AttachmentDescription, AttachmentActions, AttachmentAction, AttachmentMedia, AttachmentFrame } from "./attachment-parts";
import { Badge } from "./badge";
import { cn } from "../lib/utils";

export type AttachmentProps = ComponentPropsWithRef<"div"> & {
  name: string; mediaType?: string; status?: "ready" | "uploading" | "error";
  variant?: "outline" | "soft" | "compact"; onRemove?: () => void; disabled?: boolean;
};
export function Attachment(props: AttachmentProps | ComponentPropsWithRef<typeof AttachmentFrame>) {
 if (!("name" in props)) return <AttachmentFrame {...props} />;
 return <FileAttachment {...props}/>;
}
function FileAttachment({ name, mediaType, status = "ready", variant = "outline", onRemove, disabled, className, children, ...props }: AttachmentProps) {
  return <AttachmentFrame state={status === "ready" ? "done" : status} size={variant === "compact" ? "sm" : "default"} className={cn(variant === "soft" && "border-transparent bg-muted", className)} {...props}>
    <AttachmentMedia><FILE_TEXT aria-hidden="true"/></AttachmentMedia>
    <AttachmentContent>
      <AttachmentTitle>{name}</AttachmentTitle>
      {mediaType && <AttachmentDescription>{mediaType}</AttachmentDescription>}
      {children}
    </AttachmentContent>
    {status !== "ready" && <Badge variant={status === "error" ? "destructive" : "secondary"}>{status === "error" ? "Upload failed" : "Uploading"}</Badge>}
    {onRemove && <AttachmentActions><AttachmentAction disabled={disabled} aria-label={`Remove ${name}`} onClick={onRemove}><X aria-hidden="true"/></AttachmentAction></AttachmentActions>}
  </AttachmentFrame>;
}
export function Attachments({ className, ...props }: ComponentPropsWithRef<"div">) { return <div role="group" aria-label="Attachments" className={cn("grid min-w-0 gap-control", className)} {...props} />; }

export * from "./attachment-parts";
