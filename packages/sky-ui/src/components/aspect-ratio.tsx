import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/utils";
export function AspectRatio({ ratio = 1, className, style, ...props }: ComponentPropsWithRef<"div"> & { ratio?: number }) {
  return <div className={cn("relative w-full min-w-0 overflow-hidden", className)} style={{ aspectRatio: Number.isFinite(ratio) && ratio > 0 ? ratio : 1, ...style }} {...props} />;
}
