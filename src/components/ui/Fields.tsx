'use client';
/* Form fields: text, long text, check box, switch, a row of radio choices and a slider with a value field. */
import { useId, useState, type ComponentPropsWithRef, type ReactNode } from 'react';
import { money } from '@/lib/labels';
import { Icon, type IconName } from './Icon';

export function TextField({ label, hint, error, unit, ...rest }: { label: string; hint?: string; error?: string; unit?: string } & ComponentPropsWithRef<'input'>) {
  const id = useId();
  return (
    <div className="field">
      <label className="lab" htmlFor={id}>{label}</label>
      <div className="inputbox s40">
        <input id={id} aria-invalid={error ? true : undefined} aria-describedby={error || hint ? `${id}-h` : undefined} {...rest} />
        {unit && <span className="unit" aria-hidden="true">{unit}</span>}
      </div>
      {(error || hint) && <p id={`${id}-h`} className={error ? 'err' : 'hint'} role={error ? 'alert' : undefined}>{error ?? hint}</p>}
    </div>
  );
}

export function TextArea({ label, ...rest }: { label: string } & ComponentPropsWithRef<'textarea'>) {
  const id = useId();
  return <div className="field"><label className="lab" htmlFor={id}>{label}</label><textarea id={id} rows={4} className="area" {...rest} /></div>;
}

export function Checkbox({ children, count, ...rest }: { children: ReactNode; count?: number } & ComponentPropsWithRef<'input'>) {
  return <label className="check"><input type="checkbox" {...rest} /><span>{children}</span>{count !== undefined && <span className="count">{count}</span>}</label>;
}

export function Switch({ children, ...rest }: { children: ReactNode } & ComponentPropsWithRef<'input'>) {
  return <label className="switch"><span>{children}</span><input type="checkbox" role="switch" {...rest} /></label>;
}

export function Segmented<T extends string>({ label, hideLabel, value, options, onChange, stretch }: {
  label: string; hideLabel?: boolean; value: T; options: { value: T; label: string; icon?: IconName; count?: number }[]; onChange: (value: T) => void; stretch?: boolean;
}) {
  const id = useId();
  return (
    <fieldset className="field">
      <legend className={hideLabel ? 'sr' : 'lab'}>{label}</legend>
      <div className={`seg${stretch ? ' stretch' : ''}`}>
        {options.map((option) => (
          <label key={option.value}>
            <input type="radio" className="sr" name={id} value={option.value} checked={option.value === value} onChange={() => onChange(option.value)} />
            <span>{option.icon && <Icon name={option.icon} size={18} />}{option.label}{option.count !== undefined && <span className="count">{option.count}</span>}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** The slider gives the quick choice, the field next to it the exact one; both change the same number. */
export function RangeField({ label, value, min, max, step, unit, onChange, hint }: { label: string; value: number; min: number; max: number; step: number; unit?: string; onChange: (value: number) => void; hint?: string }) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft === null) return;
    const number = Number(draft.replace(/[^\d]/g, ''));
    setDraft(null);
    if (draft.trim() && Number.isFinite(number)) onChange(Math.min(max, Math.max(min, number)));
  };
  return (
    <div className="field range">
      <label className="lab" htmlFor={id}>{label}</label>
      <div className="inputbox s36">
        <input
          id={id} inputMode="numeric" value={draft ?? money(value)} aria-describedby={hint ? `${id}-h` : undefined}
          onChange={(event) => setDraft(event.target.value)} onBlur={commit} onKeyDown={(event) => { if (event.key === 'Enter') commit(); }}
        />
        {unit && <span className="unit" aria-hidden="true">{unit}</span>}
      </div>
      <input
        type="range" aria-label={label} aria-valuetext={`${money(value)} ${unit ?? ''}`} min={min} max={max} step={step} value={value}
        style={{ '--at': `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties} onChange={(event) => { setDraft(null); onChange(Number(event.target.value)); }}
      />
      {hint && <p id={`${id}-h`} className="hint">{hint}</p>}
    </div>
  );
}
