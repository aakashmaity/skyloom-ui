"use client";

import { useEffect, useState } from "react";
import { breakpoints } from "../generated/tokens";

export function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    const tablet = style.getPropertyValue("--breakpoint-tablet").trim() || breakpoints.tablet;
    const media = window.matchMedia("(width < " + tablet + ")");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return mobile;
}
