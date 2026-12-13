import { createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Icon } from "skyloom-ui";
import * as glyphs from "skyloom-ui/imageConfig";

describe("Phosphor Core icons", () => {
  it("renders every exported glyph in every weight on the server", () => {
    expect(glyphs.CARET_DOWN).toBe(glyphs.CARET);
    for (const Glyph of Object.values(glyphs)) {
      for (const variant of ["thin", "light", "regular", "bold", "fill", "duotone"] as const) {
        const html = renderToStaticMarkup(<Glyph variant={variant} />);
        expect(html).toContain('viewBox="0 0 256 256"');
        expect(html).toContain(`data-weight="${variant}"`);
        expect(html).toContain('<path d="');
        expect(html).toContain('aria-hidden="true"');
      }
    }
  });

  it("uses the same artwork for weight aliases and legacy names", () => {
    const { CARET, CHECK } = glyphs;
    expect(renderToStaticMarkup(<CARET variant="normal" />)).toBe(renderToStaticMarkup(<CARET />));
    expect(renderToStaticMarkup(<CHECK variant="filled" />)).toBe(renderToStaticMarkup(<CHECK variant="fill" />));
    expect(renderToStaticMarkup(<Icon name="chevron-down" />)).toBe(renderToStaticMarkup(<CARET className="size-icon" />));
    expect(renderToStaticMarkup(<CARET variant="duotone" />)).toContain('opacity="0.2"');
  });

  it("forwards labels, styles, native props and refs without losing explicit sizing", () => {
    const ref = createRef<SVGSVGElement>();
    const { CARET } = glyphs;
    const { rerender } = render(<CARET ref={ref} aria-label="Expand" color="var(--primary)" size="lg" className="custom" />);
    const icon = screen.getByRole("img", { name: "Expand" });
    expect(ref.current).toBe(icon);
    expect(icon.getAttribute("aria-hidden")).toBeNull();
    expect(icon.style.width).toBe("var(--sky-icon-lg)");
    expect(icon.style.color).toBe("var(--primary)");
    expect(icon.classList.contains("custom")).toBe(true);
    rerender(<CARET size={18} />);
    expect(icon.style.height).toBe("18px");
    expect(icon.getAttribute("aria-hidden")).toBe("true");
    rerender(<CARET size="1.5em" />);
    expect(icon.style.width).toBe("1.5em");
  });
});
