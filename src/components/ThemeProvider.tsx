"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

type Theme = "light" | "dark";

const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({
  theme: "dark",
  toggle: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const hasInteracted = useRef(false);

  /* Read saved preference once on mount */
  useEffect(() => {
    const saved = localStorage.getItem("theme") as Theme | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved === "light" || saved === "dark") setTheme(saved);
  }, []);

  /* Apply theme class + smooth transition on user-triggered switches */
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    localStorage.setItem("theme", theme);

    if (!hasInteracted.current) return;

    /* Only animate colour changes when user manually toggles */
    root.classList.add("theme-transition");
    const t = setTimeout(() => root.classList.remove("theme-transition"), 350);
    return () => clearTimeout(t);
  }, [theme]);

  const toggle = () => {
    hasInteracted.current = true;
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
