# Phosphor icons for Skyloom

## Public contract

Use [Phosphor Core](https://github.com/phosphor-icons/core) as the source of artwork. Keep imports in `packages/sky-ui/src/imageConfig.ts`. Give each glyph an uppercase named export. `CARET` is the down caret used by disclosure controls. Export the other directions explicitly.

```tsx
import { CARET, CHECK, X } from "skyloom-ui/imageConfig"

export function SampleIcons() {
  return (
    <>
      <CARET />
      <CHECK size="sm" color="var(--primary)" variant="bold" />
      <X size="lg" variant="light" aria-label="Close" />
    </>
  )
}
```

| Prop | Behavior |
| --- | --- |
| `variant` | `thin`, `light`, `regular` (default), `bold`, `fill`, `duotone`. Accept `normal` as `regular` and `filled` as `fill`. |
| `size` | Inherit component sizing by default. Accept `xs`, `sm`, `md`, `lg`, a CSS length or a number. Explicit sizes must survive parent button SVG rules. |
| `color` | Inherit `currentColor`. Allow a CSS color or a semantic variable. Duotone uses the same color with the artwork’s original opacity. |
| SVG props | Pass through refs, classes, styles, data attributes, events and accessible labels. Decorative by default. Label the button when its only child is a glyph. |

## Migration sequence

1. Generate React glyphs for a small allowlist from the six Core SVG directories. Core distributes SVG assets, so convert them during package development and ship portable ESM and declarations. Keep SVG loaders, network requests and the complete icon collection out of consuming apps. Include the upstream MIT notice.
2. Bind the generated glyphs to named exports in `imageConfig.ts`. Expose the `skyloom-ui/imageConfig` subpath. Keep the existing `Icon` name union, including `chevron-down`, `grip` and `more-horizontal`, as a compatibility layer.
3. Replace direct Lucide imports in the UI package, AI Elements, documentation and examples. Replace hand-drawn UI icons with the same bindings. Preserve data-driven SVG charts, maps, animations and filters. Remove direct Lucide dependencies once usage reaches zero.
4. Recheck disclosure rotation, directional controls, spinner animation, touch and keyboard targets, and icon-only button labels. Preserve Skyloom’s shadcn-based spacing, typography and color tokens. Phosphor artwork changes glyph contours.
5. Exercise every weight and alias, check the package exports and SSR markup, build the docs and run browser checks in mobile, tablet and laptop layouts. Compare icons in light and dark themes and both reading directions.

## Adding a glyph

Choose the kebab-case file name from [Core’s regular artwork](https://github.com/phosphor-icons/core/tree/main/assets/regular). Add an import from `./generated/phosphor/<name>` and an uppercase export in `packages/sky-ui/src/imageConfig.ts`. Run `npm run icons -w skyloom-ui` to regenerate locally. The package build and typecheck also run this step. The generator validates the source SVGs and writes one module per icon. Only compiled modules and declarations ship in the package.

The legacy `Icon` wrapper references the same bindings. Add an entry to its map only when a string-based name is useful for existing clients. For new controls, import the constant from `../imageConfig` in the package or `skyloom-ui/imageConfig` in the docs.
