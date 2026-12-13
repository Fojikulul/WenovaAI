"use client";

import { motion } from "motion/react";
import { useSyncExternalStore, type ReactNode } from "react";

const STORAGE_KEY = "wenova-theme";

type Theme = "light" | "dark";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const currentTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

// Icon paths from Lucide (lucide.dev), ISC license: sun-medium and moon.
const ICONS: Record<Theme, ReactNode> = {
  light: (
    <>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 3v1.5M12 19.5V21M4.22 4.22l1.06 1.06M18.72 18.72l1.06 1.06M3 12h1.5M19.5 12H21M4.22 19.78l1.06-1.06M18.72 5.28l1.06-1.06" />
    </>
  ),
  dark: <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />,
};

// Two-option switch: the current theme sits in a raised tile that slides between them.
export default function ThemeToggle() {
  // The server can't know the choice, so it draws the light version first.
  const theme = useSyncExternalStore(subscribe, currentTheme, () => "light" as Theme);

  function choose(next: Theme) {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be off (private windows): the theme still changes for now.
    }
  }

  return (
    <div role="group" aria-label="Theme" className="flex items-center rounded-xl border border-divider bg-surface p-0.5">
      {(["light", "dark"] as const).map((option) => {
        const active = theme === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => choose(option)}
            aria-pressed={active}
            aria-label={option === "light" ? "Light theme" : "Dark theme"}
            className={`relative flex size-9 items-center justify-center rounded-[10px] transition-colors ${
              active ? "text-heading" : "text-muted hover:text-heading"
            }`}
          >
            {active && (
              <motion.span
                layoutId="theme-tile"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
                className="absolute inset-0 rounded-[10px] border border-divider bg-background shadow-sm"
              />
            )}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
              className="relative"
            >
              {ICONS[option]}
            </svg>
          </button>
        );
      })}
    </div>
  );
}
