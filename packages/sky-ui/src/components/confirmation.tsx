"use client";

import { useId, type ComponentPropsWithRef, type ReactNode } from "react";
import { Button } from "./button";
import { Item, ItemContent, ItemTitle, ItemDescription, ItemActions } from "./item";

export type ConfirmationProps = Omit<ComponentPropsWithRef<"section">, "title"> & {
  title: string; description?: ReactNode;
  status?: "requested" | "pending" | "approved" | "denied";
  onApprove: () => void; onDeny: () => void;
  approveLabel?: string; denyLabel?: string; disabled?: boolean;
};
/** Presentational approval UI. The application owns the request and execution. */
export function Confirmation({ title, description, status = "requested", onApprove, onDeny, approveLabel = "Approve", denyLabel = "Deny", disabled, children, ...props }: ConfirmationProps) {
  const id = useId();
  return <section aria-labelledby={id} {...props}><Item variant="outline">
    <ItemContent><ItemTitle id={id}>{title}</ItemTitle>{description && <ItemDescription>{description}</ItemDescription>}{children}</ItemContent>
    {status === "requested" || status === "pending" ? <ItemActions><Button variant="outline" disabled={disabled || status === "pending"} onClick={onDeny}>{denyLabel}</Button><Button disabled={disabled || status === "pending"} onClick={onApprove}>{approveLabel}</Button></ItemActions> : null}
    <p role="status" className="w-full text-label text-muted-foreground">{{ requested: "Awaiting your decision", pending: "Saving decision", approved: "Approved", denied: "Denied" }[status]}</p>
  </Item></section>;
}
