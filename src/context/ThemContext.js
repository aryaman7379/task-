'use client'
import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

export default function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Only run on client
    if (typeof window !== 'undefined') {
      setIsDark(localStorage.getItem("isDark") === "true");
      setMounted(true);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("isDark", isDark);
    document.body.classList.toggle("DarkMode", isDark);
  }, [isDark, mounted]);

  // Prevent rendering before client mount to align DOM
  if (!mounted) return null;

  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
