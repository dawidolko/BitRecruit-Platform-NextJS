'use client';
/* Short messages at the bottom of the screen, read out politely, with one optional action such as undo. */
import { useEffect, useState } from 'react';

interface Message { id: number; text: string; action?: { label: string; run: () => void }; stay?: boolean }
let show: ((message: Message) => void) | null = null;
let last = 0;
export function toast(text: string, action?: Message['action'], stay?: boolean) { last += 1; show?.({ id: last, text, action, stay }); }

export function Toaster({ updateText, updateAction }: { updateText: string; updateAction: string }) {
  const [message, setMessage] = useState<Message | null>(null);
  useEffect(() => {
    show = setMessage;
    // public/pwa.js sends this event when a new version of the site has taken over.
    const update = () => toast(updateText, { label: updateAction, run: () => location.reload() }, true);
    addEventListener('bitrecruit:update', update);
    return () => { show = null; removeEventListener('bitrecruit:update', update); };
  }, [updateText, updateAction]);
  useEffect(() => {
    if (!message || message.stay) return;
    const timer = setTimeout(() => setMessage(null), message.action ? 7000 : 3500);
    return () => clearTimeout(timer);
  }, [message]);
  return (
    <div className="toasts" role="status" aria-live="polite">
      {message && (
        <div className="toast" key={message.id}>
          <span>{message.text}</span>
          {message.action && <button type="button" className="btn s32 toastact" onClick={() => { message.action?.run(); setMessage(null); }}>{message.action.label}</button>}
        </div>
      )}
    </div>
  );
}
