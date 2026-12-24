/* Buttons and links that look like buttons, in one scale of 32, 36, 40 and 44 px. */
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

export type Look = 'main' | 'plain' | 'quiet' | 'danger' | 'inverse';
export type Size = 32 | 36 | 40 | 44;
interface Shared { look?: Look; size?: Size; icon?: IconName; after?: IconName; on?: boolean }

const classes = ({ look = 'plain', size = 40, on }: Shared, extra = '') => `btn ${look} s${size}${on ? ' on' : ''}${extra ? ` ${extra}` : ''}`;
const inner = (icon: IconName | undefined, children: ReactNode, after: IconName | undefined) => (
  <>{icon && <Icon name={icon} size={18} />}{children}{after && <Icon name={after} size={16} />}</>
);

export function Button({ look, size, icon, after, on, loading, className, children, ...rest }: Shared & { loading?: boolean } & ComponentPropsWithRef<'button'>) {
  return (
    <button type="button" className={classes({ look, size, on }, className)} aria-busy={loading || undefined} {...rest} disabled={rest.disabled || loading}>
      {loading ? <span className="spinner" aria-hidden="true" /> : null}{inner(loading ? undefined : icon, children, after)}
    </button>
  );
}

export function LinkButton({ look, size, icon, after, on, className, children, ...rest }: Shared & ComponentPropsWithRef<'a'>) {
  return <a className={classes({ look, size, on }, className)} {...rest}>{inner(icon, children, after)}</a>;
}

/** An icon alone always has a name for screen readers and the same words in a tooltip. */
export function IconButton({ look = 'quiet', size = 40, icon, on, label, className, tip = true, ...rest }: Shared & { icon: IconName; label: string; tip?: boolean } & ComponentPropsWithRef<'button'>) {
  return (
    <button type="button" className={classes({ look, size, on }, `only${className ? ` ${className}` : ''}`)} aria-label={label} data-tip={tip ? label : undefined} {...rest}>
      <Icon name={icon} size={20} />
    </button>
  );
}
