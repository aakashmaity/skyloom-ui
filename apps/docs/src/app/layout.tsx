import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeProvider } from "skyloom-ui/components/theme-provider";
import { ThemeScript } from "skyloom-ui/components/theme-script";
import { inter, editorial } from "./fonts";
import "./globals.css";

const catalogFonts = [
  { id: "geist", label: "Default" },
  { id: "system", label: "System font" },
  { id: "inter", label: "Sans serif" },
  { id: "editorial", label: "Editorial" },
];

export const metadata: Metadata = {
  title: "Sky UI — Design System",
  description: "Explore the Sky UI component library, semantic tokens, and responsive patterns.",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" data-theme="light" data-density="comfortable" className={`${inter.variable} ${editorial.variable}`} suppressHydrationWarning><head><ThemeScript fontProfiles={catalogFonts} /></head><body><ThemeProvider fontProfiles={catalogFonts}>{children}</ThemeProvider></body></html>;
}
