"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function readStoredTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

function systemTheme(): Theme {
  if (!window.matchMedia) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme: Theme, persist: boolean) {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = theme;

  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Theme still applies for this visit when storage is unavailable.
    }
  }

  emitChange();
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);

  const media = window.matchMedia?.("(prefers-color-scheme: dark)");

  const onPreferenceChange = (event: MediaQueryListEvent) => {
    if (!readStoredTheme()) applyTheme(event.matches ? "dark" : "light", false);
  };

  const onStorageChange = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY) return;
    const next =
      event.newValue === "dark" || event.newValue === "light"
        ? event.newValue
        : systemTheme();
    applyTheme(next, false);
  };

  media?.addEventListener("change", onPreferenceChange);
  window.addEventListener("storage", onStorageChange);

  return () => {
    listeners.delete(onChange);
    media?.removeEventListener("change", onPreferenceChange);
    window.removeEventListener("storage", onStorageChange);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useLayoutEffect(() => {
    // Re-apply after React's development remount clears the inline-script attribute.
    applyTheme(readStoredTheme() ?? systemTheme(), false);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    applyTheme(next, true);
  };

  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={theme === "dark"}
      title={label}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-line bg-bg/60 text-ink transition-colors duration-150 hover:border-forest hover:bg-forest-soft"
    >
      <Moon size={18} aria-hidden="true" className="block dark:hidden" />
      <Sun size={18} aria-hidden="true" className="hidden dark:block" />
    </button>
  );
}
