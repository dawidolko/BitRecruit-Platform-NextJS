'use client';
/* What the visitor keeps on this device: skills, tracker entries and the offers picked to compare. Shared by all tabs. */
import { useSyncExternalStore } from 'react';
import { OFFER_BY_ID } from './offers';
import { EXAMPLE_SKILLS, SKILLS } from './skills';
import { parseEntries, type Entry } from './tracker';

function createStore<T>(key: string, empty: T, parse: (raw: unknown) => T) {
  let value = empty;
  let loaded = false;
  const listeners = new Set<() => void>();
  const read = () => {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? empty : parse(JSON.parse(raw));
    } catch {
      return empty;
    }
  };
  const get = () => {
    if (!loaded) { value = read(); loaded = true; }
    return value;
  };
  const tell = () => listeners.forEach((listener) => listener());
  const onStorage = (event: StorageEvent) => { if (event.key === key || event.key === null) { value = read(); tell(); } };
  return {
    get,
    set(next: T | ((now: T) => T)) {
      value = typeof next === 'function' ? (next as (now: T) => T)(get()) : next;
      loaded = true;
      // Without storage (private mode, full disk) the choice lasts until the page is closed.
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* kept in memory */ }
      tell();
    },
    use() {
      return useSyncExternalStore((listener) => {
        if (!listeners.size) addEventListener('storage', onStorage);
        listeners.add(listener);
        return () => { listeners.delete(listener); if (!listeners.size) removeEventListener('storage', onStorage); };
      }, get, () => empty);
    },
  };
}

const strings = (raw: unknown) => (Array.isArray(raw) ? raw.filter((item): item is string => typeof item === 'string') : []);

/** Null means nobody chose anything yet, so pages may show the example set and say so. */
export const skillStore = createStore<string[] | null>('bitrecruit.skills', null, (raw) => (Array.isArray(raw) ? strings(raw).filter((id) => SKILLS.has(id)) : null));
export const trackerStore = createStore<Entry[]>('bitrecruit.tracker', [], parseEntries);
export const compareStore = createStore<string[]>('bitrecruit.compare', [], (raw) => strings(raw).filter((id) => OFFER_BY_ID.has(id)).slice(0, 2));

export function toggleSkill(id: string) {
  skillStore.set((now) => {
    const list = now ?? EXAMPLE_SKILLS;
    return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
  });
}
/** Two offers fit side by side; a third one replaces the older pick. */
export function toggleCompare(id: string) {
  compareStore.set((now) => (now.includes(id) ? now.filter((item) => item !== id) : [...now.slice(-1), id]));
}
