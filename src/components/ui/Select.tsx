'use client';
/* A single choice from a short list: a button with its own chevron and a real list box, driven by the keyboard like a native one. */
import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from './Icon';
import { usePopup } from './usePopup';

export interface Option<T extends string> { value: T; label: string; note?: string }

export function Select<T extends string>({ label, value, options, onChange, size = 40, hideLabel, prefix, align, className = '' }: {
  label: string; value: T; options: Option<T>[]; onChange: (value: T) => void; size?: 36 | 40 | 44; hideLabel?: boolean; prefix?: string; align?: 'start' | 'end'; className?: string;
}) {
  const id = useId();
  const { anchor, popup, open, setOpen } = usePopup({ align });
  const [active, setActive] = useState(0);
  const typed = useRef({ text: '', at: 0 });
  const chosen = Math.max(0, options.findIndex((option) => option.value === value));

  const show = () => { setActive(chosen); setOpen(true); };
  const take = (index: number) => { onChange(options[index].value); setOpen(false); };
  useEffect(() => { if (open) popup.current?.querySelector(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' }); }, [open, active, popup]);

  const onKey = (event: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step) { event.preventDefault(); if (open) setActive((now) => Math.max(0, Math.min(options.length - 1, now + step))); else show(); return; }
    if (event.key === 'Home' || event.key === 'End') { if (open) { event.preventDefault(); setActive(event.key === 'Home' ? 0 : options.length - 1); } return; }
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); if (open) take(active); else show(); return; }
    if (event.key === 'Tab' && open) { take(active); return; }
    if (event.key.length === 1) {
      const now = event.timeStamp;
      typed.current = { text: now - typed.current.at < 700 ? typed.current.text + event.key.toLowerCase() : event.key.toLowerCase(), at: now };
      const found = options.findIndex((option) => option.label.toLowerCase().startsWith(typed.current.text));
      if (found >= 0) { if (!open) setOpen(true); setActive(found); }
    }
  };

  return (
    <div className={`field ${className}`}>
      <span className={hideLabel ? 'sr' : 'lab'} id={`${id}-l`}>{label}</span>
      <button
        ref={anchor} type="button" role="combobox" className={`btn plain s${size} pick`} aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-p`}
        aria-labelledby={`${id}-l ${id}-v`} aria-activedescendant={open ? `${id}-${active}` : undefined} onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKey}
      >
        <span id={`${id}-v`}>{prefix && <span className="muted">{prefix} </span>}{options[chosen]?.label}</span><Icon name="chevronDown" size={16} />
      </button>
      <div ref={popup} id={`${id}-p`} popover="manual" className="pop" role="listbox" aria-labelledby={`${id}-l`}>
        {options.map((option, index) => (
          <div
            key={option.value} id={`${id}-${index}`} data-i={index} role="option" aria-selected={index === chosen} className={`opt${index === active ? ' act' : ''}`}
            onPointerMove={() => setActive(index)} onClick={() => { take(index); anchor.current?.focus(); }}
          >
            <span>{option.label}{option.note && <small>{option.note}</small>}</span>{index === chosen && <Icon name="check" size={18} />}
          </div>
        ))}
      </div>
    </div>
  );
}
