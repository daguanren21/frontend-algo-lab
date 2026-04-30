"use client";

import { Languages, Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@frontend-algo-lab/content";
import { switchLocalePath } from "../i18n";

type Theme = "light" | "dark";

export function SiteControls({
  languageLabel,
  locale
}: {
  languageLabel: string;
  locale: Locale;
}) {
  const [theme, setTheme] = useState<Theme>("light");
  const pathname = usePathname();

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("frontend-algo-theme");
    const initialTheme: Theme = storedTheme === "dark" ? "dark" : "light";
    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  function changeTheme(nextTheme: Theme) {
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("frontend-algo-theme", nextTheme);
  }

  return (
    <div className="flex items-center gap-2">
      <label className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line bg-white/75 px-2 text-sm font-bold text-ink">
        <Languages size={15} aria-hidden />
        <span className="sr-only">{languageLabel}</span>
        <select
          className="cursor-pointer bg-transparent text-sm font-bold outline-none"
          aria-label={languageLabel}
          value={locale}
          onChange={(event) => {
            window.location.href = switchLocalePath(pathname, event.target.value as Locale);
          }}
        >
          <option value="en">English</option>
          <option value="zh">中文</option>
        </select>
      </label>
      <button
        className="grid size-9 cursor-pointer place-items-center rounded-lg border border-line bg-white/75 text-ink hover:border-mint"
        aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        aria-pressed={theme === "dark"}
        title={theme === "dark" ? "Light theme" : "Dark theme"}
        onClick={() => changeTheme(theme === "dark" ? "light" : "dark")}
        type="button"
      >
        {theme === "dark" ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
      </button>
    </div>
  );
}
