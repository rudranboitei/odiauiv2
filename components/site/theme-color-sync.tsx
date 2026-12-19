"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";

const THEME_COLORS = {
  light: "#fafafa",
  dark: "#09090b",
} as const;

/** Keeps the mobile browser status bar (`meta[name="theme-color"]`) synced with the active theme. */
export function ThemeColorSync() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const mode = resolvedTheme === "dark" ? "dark" : "light";
    const color = THEME_COLORS[mode];

    document.documentElement.style.colorScheme = mode;

    const existing = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
    if (existing.length > 0) {
      existing.forEach((meta) => {
        meta.content = color;
        meta.removeAttribute("media");
      });
    } else {
      const meta = document.createElement("meta");
      meta.name = "theme-color";
      meta.content = color;
      document.head.appendChild(meta);
    }
  }, [resolvedTheme]);

  return null;
}
