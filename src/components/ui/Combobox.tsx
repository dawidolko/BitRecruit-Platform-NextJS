'use client';
/* A text field with suggestions below it. The field keeps the focus; arrows move through the list. */
import { useEffect, useId, useState, type ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import { usePopup } from './usePopup';

export interface Choice { key: string; label: string; note?: string; group?: string; lead?: ReactNode }

export function Combobox({ label, hideLabel, placeholder, value, onValue, choices, onPick, onEnter, icon = 'search', size = 44, clearLabel, empty, className = '' }: {
  label: string; hideLabel?: boolean; placeholder?: string; value: string; onValue: (value: string) => void; choices: Choice[]; onPick: (choice: Choice) => void;
  /** Enter with nothing highlighted: the typed text itself is the answer. */
  onEnter?: () => void; icon?: IconName; size?: 40 | 44; clearLabel: string; empty?: string; className?: string;
}) {
  const id = useId();
  const { anchor, popup, open, setOpen, place } = usePopup<HTMLDivElement>({ match: true });
  const [active, setActive] = useState(-1);
  const shown = open && (choices.length > 0 || Boolean(empty && value.trim()));
  useEffect(() => { if (shown) place(); }, [shown, choices, place]);
  useEffect(() => { if (shown && active >= 0) popup.current?.querySelector(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' }); }, [shown, active, popup]);
  const take = (index: number) => { onPick(choices[index]); setActive(-1); setOpen(false); };

  const onKey = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) { setOpen(true); return; }
      const total = choices.length + 1;
      setActive((now) => ((now + 1 + (event.key === 'ArrowDown' ? 1 : -1) + total) % total) - 1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (shown && active >= 0 && choices[active]) take(active);
      else { setOpen(false); onEnter?.(); }
    } else if (event.key === 'Tab') setOpen(false);
  };

  return (
    <div className={`field ${className}`}>
      <label className={hideLabel ? 'sr' : 'lab'} htmlFor={id}>{label}</label>
      <div ref={anchor} className={`inputbox s${size}`}>
        <Icon name={icon} size={20} />
        <input
          id={id} type="text" role="combobox" autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="search" placeholder={placeholder} value={value}
          aria-expanded={shown} aria-controls={`${id}-p`} aria-autocomplete="list" aria-activedescendant={shown && active >= 0 ? `${id}-${active}` : undefined}
          onChange={(event) => { onValue(event.target.value); setActive(-1); setOpen(true); }} onFocus={(event) => { event.target.select(); }} onClick={() => setOpen(true)} onKeyDown={onKey}
        />
        {value && <button type="button" className="btn quiet s32 only" aria-label={clearLabel} onClick={() => { onValue(''); setOpen(false); document.getElementById(id)?.focus(); }}><Icon name="x" size={18} /></button>}
      </div>
      <div ref={popup} id={`${id}-p`} popover="manual" className={`pop${shown ? '' : ' none'}`} role="listbox" aria-label={label}>
        {choices.map((choice, index) => (
          <div key={choice.key} role="presentation">
            {choice.group && choice.group !== choices[index - 1]?.group && <div className="optgroup" role="presentation">{choice.group}</div>}
            <div id={`${id}-${index}`} data-i={index} role="option" aria-selected={index === active} className={`opt${index === active ? ' act' : ''}`} onPointerMove={() => setActive(index)} onPointerDown={(event) => event.preventDefault()} onClick={() => take(index)}>
              {choice.lead}<span>{choice.label}{choice.note && <small>{choice.note}</small>}</span>
            </div>
          </div>
        ))}
        {!choices.length && <p className="optnone">{empty}</p>}
      </div>
    </div>
  );
}
