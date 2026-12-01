/**
 * Light / dark theme. The site opens in light; the visitor's choice from the
 * toggle is saved in localStorage ("adzvo-theme"). index.html applies it before
 * first paint; this hook keeps React in sync and toggles it.
 *
 * Some pages are always dark (the About page). They call forceDark(true) while
 * open: the page stays dark whatever the toggle says, the toggle still saves the
 * visitor's preference, and leaving the page restores that preference.
 */
import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";
const KEY = "adzvo-theme";
let forcedDark = false;

/** The visitor's saved preference (what the toggle shows). */
export function currentTheme(): Theme {
  if (typeof document === "undefined") return "light";
  try {
    const t = localStorage.getItem(KEY);
    if (t === "light" || t === "dark") return t;
  } catch { /* private mode */ }
  return "light"; // the site's default until the visitor picks
}

/** Paint the page: dark when the visitor chose dark or the page forces it. */
function paint(t: Theme, animate = true) {
  const r = document.documentElement;
  const dark = forcedDark || t === "dark";
  if (animate) r.classList.add("theme-switching");
  r.classList.toggle("dark", dark);
  r.style.colorScheme = dark ? "dark" : "light";
  if (animate) window.setTimeout(() => r.classList.remove("theme-switching"), 450);
}

export function applyTheme(t: Theme) {
  try { localStorage.setItem(KEY, t); } catch { /* private mode */ }
  paint(t);
  window.dispatchEvent(new CustomEvent("adzvo-theme", { detail: t }));
}

/** Keep the page dark while `on` (e.g. the About page), then hand back to the visitor's choice. */
export function forceDark(on: boolean) {
  forcedDark = on;
  paint(currentTheme());
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(currentTheme);
  useEffect(() => {
    const sync = () => setTheme(currentTheme());
    window.addEventListener("adzvo-theme", sync);
    return () => window.removeEventListener("adzvo-theme", sync);
  }, []);
  const toggle = useCallback(() => applyTheme(currentTheme() === "dark" ? "light" : "dark"), []);
  return { theme, toggle };
}
