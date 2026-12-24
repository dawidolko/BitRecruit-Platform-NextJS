'use client';
/* A window over the page. On a phone it is a sheet from the bottom edge; `full` makes the sheet as high as the screen. */
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { IconButton } from './Button';

export function Dialog({ open, onClose, title, closeLabel, children, foot, wide, full, className = '' }: {
  open: boolean; onClose: () => void; title: string; closeLabel: string; children: ReactNode; foot?: ReactNode; wide?: boolean; full?: boolean; className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) { dialog.showModal(); document.documentElement.classList.add('locked'); }
    if (!open && dialog.open) dialog.close();
    return () => document.documentElement.classList.remove('locked');
  }, [open]);
  return (
    <dialog
      ref={ref} className={`dlg${wide ? ' wide' : ''}${full ? ' full' : ''} ${className}`} aria-labelledby={id} onClose={onClose}
      onClick={(event) => { if (event.target === ref.current) onClose(); }}
    >
      {open && (
        <div className="dlgbox">
          <div className="dlghead"><h2 id={id} tabIndex={-1} autoFocus>{title}</h2><IconButton icon="x" label={closeLabel} tip={false} onClick={onClose} /></div>
          <div className="dlgbody">{children}</div>
          {foot && <div className="dlgfoot">{foot}</div>}
        </div>
      )}
    </dialog>
  );
}
