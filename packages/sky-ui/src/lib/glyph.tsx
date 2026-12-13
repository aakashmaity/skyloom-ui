import type { ComponentPropsWithRef } from "react";
import { cn } from "./utils";

type Weight = "thin" | "light" | "regular" | "bold" | "fill" | "duotone";
export type IconVariant = Weight | "normal" | "filled";
const sizes = { xs: "var(--sky-icon-xs)", sm: "var(--sky-icon-sm)", md: "var(--sky-icon)", lg: "var(--sky-icon-lg)" };
export type IconSize = keyof typeof sizes | number | (string & {});
export type GlyphProps = Omit<ComponentPropsWithRef<"svg">, "children" | "size"> & {
  size?: IconSize;
  variant?: IconVariant;
};
type Artwork = Record<Weight, readonly { d: string; opacity?: number }[]>;

export function createGlyph(name: string, artwork: Artwork) {
  function Glyph({ variant = "regular", size, className, style, color, "aria-label": label, "aria-labelledby": labelledBy, ...props }: GlyphProps) {
    const weight = variant === "normal" ? "regular" : variant === "filled" ? "fill" : variant;
    const extent = typeof size === "string" && Object.hasOwn(sizes, size) ? sizes[size as keyof typeof sizes] : size;
    const named = Boolean(label || labelledBy);
    const dimensions = extent === undefined ? undefined : { width: extent, height: extent };
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"
        width="var(--sky-glyph-size)" height="var(--sky-glyph-size)" data-glyph={name} data-weight={weight}
        role={named ? "img" : undefined} aria-hidden={named ? undefined : true}
        aria-label={label} aria-labelledby={labelledBy} focusable="false"
        className={cn("block shrink-0", className)}
        style={{ ...dimensions, color, ...style }}
        {...props}>
        {artwork[weight].map((path, index) => <path key={index} {...path} />)}
      </svg>
    );
  }
  Glyph.displayName = name;
  return Glyph;
}
