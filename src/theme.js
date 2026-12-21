import { useSyncExternalStore } from "react";

// The initial theme is applied by the inline script in index.html (no flash);
// this module owns changes after that. The source of truth is <html data-theme>.
const KEY = "jmehta-theme";
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());

const subscribe = (cb) => {
    listeners.add(cb);
    return () => listeners.delete(cb);
};
const getTheme = () => document.documentElement.dataset.theme;

export function syncThemeColor() {
    const meta = document.querySelector('meta[name="theme-color"][data-dynamic]');
    if (meta) meta.setAttribute("content", getTheme() === "light" ? "#f6f3ec" : "#0a0b0d");
}

export function toggleTheme() {
    const root = document.documentElement;
    const next = getTheme() === "light" ? "dark" : "light";
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        root.classList.add("theme-anim");
        setTimeout(() => root.classList.remove("theme-anim"), 400);
    }
    root.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch { /* storage unavailable */ }
    syncThemeColor();
    emit();
}

// null during SSR / first render, then "light" | "dark".
export const useTheme = () => useSyncExternalStore(subscribe, getTheme, () => null);
