"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import {
  applyClientTheme,
  findClientTheme,
  readStoredClientThemeId,
  themeChangeEventName,
  themeStorageKey,
} from "@/lib/branding";

export function ClientThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const syncTheme = () => {
      applyClientTheme(findClientTheme(readStoredClientThemeId()));
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === themeStorageKey) {
        syncTheme();
      }
    };

    syncTheme();
    window.addEventListener("storage", handleStorage);
    window.addEventListener(themeChangeEventName, syncTheme);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(themeChangeEventName, syncTheme);
    };
  }, []);

  return children;
}
