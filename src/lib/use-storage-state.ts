"use client";

import { useCallback, useEffect, useState } from "react";
import { notifyStoreChange } from "./store";

export function useStorageState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return fallback;
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    const refresh = () => {
      try {
        const raw = window.localStorage.getItem(key);
        setValue(raw ? (JSON.parse(raw) as T) : fallback);
      } catch {
        setValue(fallback);
      }
    };

    window.addEventListener("storage", refresh);
    window.addEventListener("alloPieces-storage", refresh as EventListener);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("alloPieces-storage", refresh as EventListener);
    };
  }, [fallback, key]);

  const setStoredValue = useCallback(
    (next: T | ((current: T) => T)) => {
      setValue((current) => {
        const resolved = typeof next === "function" ? (next as (current: T) => T)(current) : next;
        if (typeof window !== "undefined") {
          window.localStorage.setItem(key, JSON.stringify(resolved));
          notifyStoreChange();
        }
        return resolved;
      });
    },
    [key]
  );

  return [value, setStoredValue] as const;
}
