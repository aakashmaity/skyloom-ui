---
name: skyloom-ui-maintenance
description: Maintain Skyloom UI components, themes, icons and documentation previews in this monorepo. Use for design token audits, styling changes, new variants, responsive fixes and package verification.
---

# Maintain Skyloom UI

Work from the repository root. Read the existing component, its exports in `packages/sky-ui/src/index.ts`, and the corresponding example under `apps/docs/src/features/design-system`. Check `packages/sky-ui/GUIDE.md` for the public API.

## Choose a token

- Find the semantic role in `packages/sky-ui/src/tokens.css`. Use the existing spacing, typography, radius, elevation, color, motion and layer scales. Put new fixed lengths in rem there. Use font-relative units for optical alignment and text measures when the value must follow the type.
- Define matching foreground and surface roles for light, dark and sepia. Check compact density and appearance overrides. Apply theme settings to the document root so overlays and notifications inherit the same roles.
- Map roles in `packages/sky-ui/src/styles.css` under `@theme inline`. Keep static breakpoint declarations in `@theme static`. Use the exported `breakpoints` for labels. Register new utility names in `src/lib/utils.ts` when needed for class merging and verify caller overrides.
- Prefer `p-panel`, `gap-control`, `text-label`, `bg-popover`, `rounded-control` and `shadow-raised`. Keep numeric spacing, raw palette values and fixed inline styling out of package components, docs and copyable examples.
- For APIs requiring numbers, read the computed token when runtime overrides matter. Use `packages/sky-ui/scripts/generate-tokens.mjs` for numeric defaults and breakpoint strings derived from CSS. The build regenerates `src/generated`. Edit the source definitions.
- Keep fluid layout fractions, full viewport bounds, zero, SVG viewBox geometry and measured canvas or drag coordinates in rendering code. Review a checker finding at its source before adding an exception.

## Maintain components and previews

Reuse an existing variant for small visual differences. Preserve public props, refs, accessible names, keyboard behavior and controlled state. Import Phosphor glyphs through `imageConfig` and use named icon sizes. Pair each new glyph with its export there.

Keep the demo, controls and copyable source in sync. Use `catalog.ts` for grouped examples and `reference.ts` for reference entries. Choose standard preview width for forms and cards, full width for charts and panels, and intrinsic sizing for compact triggers. Check the rendered content inside the preview frame for clipping.

## Verify

Run `npm run check:tokens` for a focused scan. Run `npm run check` to regenerate package assets, build, typecheck, compile Tailwind and run unit tests. On Windows use `npm.cmd` when PowerShell blocks npm scripts.

Build the docs with `npm run build` before running relevant specs via `npm run test:browser -- tests/browser/reference.spec.ts`. Check the changed examples on narrow mobile, tablet and laptop layouts. For toasts, check a stack, status and dismiss glyph alignment, long text, keyboard dismissal and reduced motion. Report checks performed and any limits.
