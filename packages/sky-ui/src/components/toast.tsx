"use client";

import type { ComponentProps, CSSProperties } from "react";
import { Toaster as SonnerToaster } from "sonner";
import { CHECK_CIRCLE, INFO, SPINNER, WARNING, WARNING_CIRCLE, X } from "../imageConfig";

export { toast } from "sonner";

const toastIcons = {
  success: <CHECK_CIRCLE variant="fill" className="text-success" />,
  info: <INFO variant="fill" className="text-info" />,
  warning: <WARNING variant="fill" className="text-warning" />,
  error: <WARNING_CIRCLE variant="fill" className="text-destructive" />,
  loading: <SPINNER className="motion-safe:animate-spin" />,
  close: <X size="sm" />,
};

const toastClasses = {
  toast: "sky-toast sky-border flex w-full items-start gap-inline rounded-lg border-border bg-popover p-panel font-body text-label text-popover-foreground shadow-lg",
  icon: "relative grid h-badge w-icon shrink-0 place-items-center",
  content: "grid min-w-0 flex-1 gap-fine wrap-anywhere",
  title: "text-label font-medium",
  description: "text-small text-muted-foreground",
  actionButton: "sky-focus h-field-xs self-center rounded-md bg-primary px-inline text-small text-primary-foreground",
  cancelButton: "sky-focus h-field-xs self-center rounded-md bg-secondary px-inline text-small text-secondary-foreground",
  closeButton: "sky-focus order-last -my-fine -me-fine grid size-field-xs shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:bg-secondary",
};

export function Toaster({ toastOptions, icons, style, ...props }: ComponentProps<typeof SonnerToaster>) {
  return (
    <SonnerToaster
      offset="var(--sky-space-page-wide)"
      mobileOffset="var(--sky-space-page)"
      {...props}
      style={{ "--width": "var(--sky-toast-width)", ...style } as CSSProperties}
      icons={{ ...toastIcons, ...icons }}
      toastOptions={{
        ...toastOptions,
        unstyled: true,
        classNames: { ...toastClasses, ...toastOptions?.classNames },
      }}
    />
  );
}
