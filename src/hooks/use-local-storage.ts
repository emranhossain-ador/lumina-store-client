"use client";
import { useEffect, useState } from "react";

/** SSR-safe localStorage state: renders `initial` first, hydrates after mount. */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const s = localStorage.getItem(key); if (s) setValue(JSON.parse(s) as T); } catch {}
    setReady(true);
  }, [key]);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }, [key, value, ready]);
  return [value, setValue, ready] as const;
}
