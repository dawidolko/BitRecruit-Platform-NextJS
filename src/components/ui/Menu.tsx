'use client';
/* A button that opens a short list of actions or links. */
import { useEffect } from 'react';
import { IconButton } from './Button';
import { Icon, type IconName } from './Icon';
import { usePopup } from './usePopup';

export interface MenuItem { label: string; icon?: IconName; href?: string; external?: boolean; danger?: boolean; current?: boolean; disabled?: boolean; onSelect?: () => void }

export function Menu({ label, icon = 'dots', items, size = 36, align = 'end', className }: { label: string; icon?: IconName; items: (MenuItem | 'line')[]; size?: 32 | 36 | 40 | 44; align?: 'start' | 'end'; className?: string }) {
  const { anchor, popup, open, setOpen } = usePopup({ align });
  const rows = () => [...(popup.current?.querySelectorAll<HTMLElement>('[role=menuitem]:not([aria-disabled=true])') ?? [])];
  useEffect(() => { if (open) popup.current?.querySelector<HTMLElement>('[role=menuitem]:not([aria-disabled=true])')?.focus(); }, [open, popup]);

  const onKey = (event: React.KeyboardEvent) => {
    const list = rows();
    const at = list.indexOf(document.activeElement as HTMLElement);
    const next = { ArrowDown: (at + 1) % list.length, ArrowUp: (at - 1 + list.length) % list.length, Home: 0, End: list.length - 1 }[event.key];
    if (next !== undefined) { event.preventDefault(); list[next]?.focus(); }
    if (event.key === 'Tab') setOpen(false);
  };
  const content = (item: MenuItem) => <>{item.icon && <Icon name={item.icon} size={18} />}<span>{item.label}</span>{item.current && <Icon name="check" size={18} />}</>;

  return (
    <>
      <IconButton ref={anchor} icon={icon} label={label} size={size} className={className} tip={!open} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} />
      <div ref={popup} popover="manual" className="pop" role="menu" aria-label={label} onKeyDown={onKey}>
        {items.map((item, index) => {
          if (item === 'line') return <div key={index} className="optline" role="separator" />;
          const shared = { role: 'menuitem', tabIndex: -1, className: `opt${item.danger ? ' danger' : ''}`, 'aria-disabled': item.disabled || undefined };
          return item.href
            ? <a key={index} {...shared} href={item.href} {...(item.external ? { target: '_blank', rel: 'noopener' } : {})}>{content(item)}</a>
            : <button key={index} type="button" {...shared} onClick={() => { if (item.disabled) return; setOpen(false); anchor.current?.focus(); item.onSelect?.(); }}>{content(item)}</button>;
        })}
      </div>
    </>
  );
}
