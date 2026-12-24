'use client';
/*
 * Adds the shared accessibility panel and support button once React has taken over the page; earlier, their elements would disturb hydration.
 * Their round buttons float only on wide content pages. Elsewhere the header, the menu and the footer open the same panel.
 */
import { useEffect } from 'react';

export function openAccessibility() {
  const toggle = document.querySelector<HTMLButtonElement>('.a11yp__toggle');
  // The panel closes itself on a click outside, so it is opened after the present click has ended.
  if (toggle) setTimeout(() => { if (toggle.getAttribute('aria-expanded') !== 'true') toggle.click(); });
}

export function SharedWidgets() {
  useEffect(() => {
    for (const [src, accent] of [['/a11y/a11y-panel.js', '#1746c7'], ['/support/support-button.js', '']]) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = Object.assign(document.createElement('script'), { src, async: false });
      if (accent) script.dataset.accent = accent;
      document.body.appendChild(script);
    }
    // Where the round button is hidden, closing the panel gives the focus back to the button in the header.
    const back = (event: Event) => {
      const closed = event instanceof KeyboardEvent ? event.key === 'Escape' : (event.target as Element).closest?.('.a11yp__close');
      const toggle = document.querySelector<HTMLElement>('.a11yp__toggle');
      if (closed && toggle?.getAttribute('aria-expanded') === 'true' && !toggle.offsetParent && getComputedStyle(toggle).display === 'none') setTimeout(() => document.querySelector<HTMLElement>('[data-a11y-open]')?.focus());
    };
    document.addEventListener('keydown', back, true);
    document.addEventListener('click', back, true);
    return () => { document.removeEventListener('keydown', back, true); document.removeEventListener('click', back, true); };
  }, []);
  return null;
}
