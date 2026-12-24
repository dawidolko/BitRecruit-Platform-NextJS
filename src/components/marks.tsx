/* Small pictures used everywhere: the logo, marks of the invented companies, technology icons and the row of bits that shows a match. */
import { COMPANIES } from '@/lib/companies';
import { SKILLS } from '@/lib/skills';
import { Icon } from './ui/Icon';

/** A letter b built of square bits; the light one is the bit that matches. */
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="7" fill="#1746c7" />
      <path fill="#fff" d="M8 5h5v5H8zM8 11h5v5H8zM8 17h5v5H8zM8 23h5v5H8zM14 11h5v5h-5zM14 23h5v5h-5z" /><path fill="#ffe14d" d="M20 17h5v5h-5z" />
    </svg>
  );
}
export const Logo = () => <span className="logo"><LogoMark /><span className="wide-type">BitRecruit</span></span>;

const MARKS: Record<string, [string, React.ReactNode]> = {
  lumbrix: ['#0c6e6e', <path key="a" d="M22 9 13 21h6l-2 10 10-13h-6l3-9z" />],
  ostoja: ['#22315c', <><path key="a" d="M11 13h18v5H11z" /><path key="b" d="M11 20h18v8H11z" opacity=".55" /></>],
  fernloop: ['#2f7d32', <path key="a" d="M20 31V17m0 6c-7 0-9-4-9-9 6 0 9 3 9 9Zm0-4c0-6 3-9 9-9 0 6-3 9-9 9Z" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />],
  kartezja: ['#c2371f', <path key="a" d="M20 8a9 9 0 0 1 9 9c0 6-9 15-9 15s-9-9-9-15a9 9 0 0 1 9-9Zm0 5.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7Z" fillRule="evenodd" />],
  northquill: ['#3b3f46', <path key="a" d="M12 30V11l16 18V10" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />],
  medyana: ['#0d7fa5', <path key="a" d="M16.500 10h7v6.500H30v7h-6.500V30h-7v-6.500H10v-7h6.500z" />],
  zwrotnica: ['#8a1538', <path key="a" d="M14 31V9m0 14c0-7 12-5 12-14m0 22v-8" fill="none" stroke="#fff" strokeWidth="3.600" strokeLinecap="round" />],
  bitnia: ['#e5a800', <path key="a" fill="#241d00" d="M10 10h9v9h-9zM21 21h9v9h-9zM21 10h9v9h-9z" />],
  halvard: ['#101828', <path key="a" d="m20 8 10 4v8c0 6-4 10-10 12-6-2-10-6-10-12v-8z" fill="none" stroke="#7ee0b0" strokeWidth="3" strokeLinejoin="round" />],
  plonek: ['#6b8e12', <path key="a" d="M9 27c4-5 18-5 22 0M9 21c4-5 18-5 22 0M20 8v7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />],
  tessera: ['#d94f8a', <><path key="a" d="M10 10h20L10 30z" /><path key="b" d="M30 14v16H14z" opacity=".55" /></>],
  okon: ['#1f6fd6', <><path key="a" d="M8 20c5-9 15-9 19-2l5-4v12l-5-4c-4 7-14 7-19-2Z" /><circle key="b" cx="15" cy="19" r="1.800" fill="#1f6fd6" /></>],
  gridwell: ['#5a4632', <path key="a" d="M10 10h8v8h-8zM22 10h8v8h-8zM10 22h8v8h-8zM22 22h8v8h-8z" />],
  sownik: ['#0f6a55', <path key="a" d="M20 13c-3-3-7-3-11-2v17c4-1 8-1 11 2 3-3 7-3 11-2V11c-4-1-8-1-11 2Zm0 0v17" fill="none" stroke="#fff" strokeWidth="2.800" strokeLinejoin="round" />],
};
export function CompanyMark({ id, name, size = 40 }: { id?: string; name?: string; size?: number }) {
  const mark = id ? MARKS[id] : undefined;
  if (!mark) {
    const letter = (name ?? COMPANIES.get(id ?? '')?.name ?? '?').trim().charAt(0).toUpperCase() || '?';
    return <span className="mark letter" style={{ width: size, height: size, fontSize: size * .45 }} aria-hidden="true">{letter}</span>;
  }
  return <svg className="mark" width={size} height={size} viewBox="0 0 40 40" fill="#fff" aria-hidden="true" focusable="false"><rect width="40" height="40" rx="9" fill={mark[0]} />{mark[1]}</svg>;
}

/** The icon stands on white in both themes, because many of these marks are dark. */
export function TechIcon({ id, size = 24 }: { id: string; size?: number }) {
  return (
    <span className="tech" style={{ width: size, height: size }} aria-hidden="true">
      {SKILLS.get(id)?.icon ? <img src={`/tech/${id}.svg`} alt="" width={size} height={size} loading="lazy" decoding="async" /> : <Icon name="stack2" size={size * .72} />}
    </span>
  );
}

/** One square per required skill, filled when the visitor has it. Without a label it stands next to a text that says the same. */
export function Bits({ have, all, label }: { have: number; all: number; label?: string }) {
  return <span className={`bits${have === all ? ' whole' : ''}`} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>{Array.from({ length: all }, (_, i) => <i key={i} className={i < have ? 'yes' : ''} />)}</span>;
}
