/*
 * Offers saved by the visitor. There is no account and no backend, so the ids
 * live in localStorage and stay on the device. Every component that uses the
 * hook shares one list, also between tabs. When the browser blocks storage,
 * the list lasts until the page is closed.
 */
import { useSyncExternalStore } from "react";

const STORAGE_KEY = "bitrecruit:saved-offers";
const NONE: string[] = [];
const listeners = new Set<() => void>();

let memory: string | null = null;
let lastRaw: string | null = null;
let lastIds: string[] = NONE;

const readRaw = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? memory;
  } catch {
    return memory;
  }
};

const parseIds = (raw: string | null): string[] => {
  if (!raw) return NONE;
  try {
    const value = JSON.parse(raw);
    return Array.isArray(value)
      ? value.filter((id): id is string => typeof id === "string")
      : NONE;
  } catch {
    return NONE;
  }
};

const getSnapshot = () => {
  const raw = readRaw();
  if (raw !== lastRaw) {
    lastRaw = raw;
    lastIds = parseIds(raw);
  }
  return lastIds;
};

const getServerSnapshot = () => NONE;

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

const toggleSaved = (id: string) => {
  const ids = getSnapshot();
  memory = JSON.stringify(
    ids.includes(id) ? ids.filter((saved) => saved !== id) : [...ids, id],
  );
  try {
    window.localStorage.setItem(STORAGE_KEY, memory);
  } catch {}
  listeners.forEach((listener) => listener());
};

export const useSavedOffers = () => ({
  savedIds: useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot),
  toggleSaved,
});
