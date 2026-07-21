/**
 * ThemeContext.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Global light / dark theme system for GB Tourism.
 *
 * • Persists preference to localStorage under key "gb_theme".
 * • On mount, reads the stored value (or falls back to system preference).
 * • Applies the "dark" class to <html> for Tailwind's dark-mode selector.
 * • Exports `useTheme()` hook for consumption in any component.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { createContext, useContext, useEffect, useState } from "react";

// ─── Context ──────────────────────────────────────────────────────────────────
const ThemeContext = createContext({
  isDark: false,
  toggleTheme: () => {},
});

// ─── Provider ─────────────────────────────────────────────────────────────────
export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    // 1. Check localStorage first
    const stored = localStorage.getItem("gb_theme");
    if (stored !== null) return stored === "dark";

    // 2. Fall back to OS / browser preference
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // Sync the "dark" class on <html> whenever isDark changes
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("gb_theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useTheme() {
  return useContext(ThemeContext);
}

export default ThemeContext;
