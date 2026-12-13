import { LIST, UPLOAD_SIMPLE, PLAY, PAUSE, ARROW_COUNTER_CLOCKWISE, MAGNIFYING_GLASS, ARROW_RIGHT, ARROWS_OUT_LINE_HORIZONTAL, CARET, CARET_UP, CARET_RIGHT, ARROW_UP, ARROW_DOWN, ARROW_LEFT, CHECK, X, DOTS_SIX_VERTICAL, DOTS_THREE, type GlyphProps } from "../imageConfig";
import { cn } from "../lib/utils";

const icons = {
  menu: LIST,
  upload: UPLOAD_SIMPLE,
  play: PLAY,
  pause: PAUSE,
  reset: ARROW_COUNTER_CLOCKWISE,
  search: MAGNIFYING_GLASS,
  "arrow-right": ARROW_RIGHT,
  compare: ARROWS_OUT_LINE_HORIZONTAL,
  "chevron-down": CARET,
  "chevron-up": CARET_UP,
  "chevron-right": CARET_RIGHT,
  "arrow-up": ARROW_UP,
  "arrow-down": ARROW_DOWN,
  "arrow-left": ARROW_LEFT,
  check: CHECK,
  close: X,
  grip: DOTS_SIX_VERTICAL,
  "more-horizontal": DOTS_THREE,
} as const;

export type IconName = keyof typeof icons;
export type IconProps = GlyphProps & { name: IconName };

export function Icon({ name, className, ...props }: IconProps) {
  const Glyph = icons[name];
  return <Glyph className={cn("size-icon", className)} {...props} />;
}
