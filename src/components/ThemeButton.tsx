'use client';
/* Light and dark theme. The system setting decides until somebody presses the button. */
import { useSyncExternalStore } from 'react';
import { Icon } from './ui/Icon';

export const THEME_SCRIPT = "(function(){var t;try{t=localStorage.getItem('bitrecruit.theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t})()";
const listeners = new Set<() => void>();

export function ThemeButton({ labels, className = '', row }: { labels: [dark: string, light: string]; className?: string; row?: boolean }) {
  const dark = useSyncExternalStore((listener) => { listeners.add(listener); return () => listeners.delete(listener); }, () => document.documentElement.dataset.theme === 'dark', () => false);
  const label = labels[dark ? 1 : 0];
  const change = () => {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('bitrecruit.theme', next); } catch { /* the choice lasts for this page */ }
    listeners.forEach((listener) => listener());
  };
  return row
    ? <button type="button" className="sheetrow" onClick={change}><Icon name={dark ? 'sun' : 'moon'} size={22} />{label}</button>
    : <button type="button" className={`btn quiet s40 only ${className}`} aria-label={label} data-tip={label} onClick={change}><Icon name={dark ? 'sun' : 'moon'} size={20} /></button>;
}
