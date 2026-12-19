"use client";

import { THEME_STORAGE_KEY } from "@/lib/theme";

const script = `(function(){try{var key=${JSON.stringify(
  THEME_STORAGE_KEY,
)};var saved=localStorage.getItem(key);var dark=saved==="dark"||(!saved&&window.matchMedia("(prefers-color-scheme: dark)").matches);var theme=dark?"dark":"light";document.documentElement.setAttribute("data-theme",theme);document.documentElement.style.colorScheme=theme}catch(e){}})()`;

export function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}
