"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      className="theme icon"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <span className="sun">
        <span className="sr-only">Switch to light theme</span>
        <Sun />
      </span>
      <span className="moon">
        <span className="sr-only">Switch to dark theme</span>
        <Moon />
      </span>
    </button>
  );
}
