/* The application tracker: entries, moves between columns and reading a saved or imported file safely. */
export type Stage = 'saved' | 'applied' | 'interview' | 'offer' | 'closed';
export const STAGES: Stage[] = ['saved', 'applied', 'interview', 'offer', 'closed'];

export interface Entry {
  id: string;
  /** Set for a sample offer of this board; own applications carry their own title and company. */
  offer?: string;
  title: string;
  company: string;
  link: string;
  pay: string;
  note: string;
  /** Next step as YYYY-MM-DD, or an empty text. */
  next: string;
  stage: Stage;
  /** When the entry came to its present stage, as YYYY-MM-DD. */
  since: string;
}

/** Local date, because "applied today" means the day on the visitor's calendar and not in UTC. */
export const isoDay = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

export const newEntry = (fields: Partial<Entry> & { id: string }, today = isoDay()): Entry =>
  ({ title: '', company: '', link: '', pay: '', note: '', next: '', stage: 'saved', since: today, ...fields });

/** Puts an entry in a column, before another entry or at the end. The order of the list is the order on the board. */
export function moveEntry(entries: Entry[], id: string, stage: Stage, before?: string | null, today = isoDay()): Entry[] {
  const entry = entries.find((item) => item.id === id);
  if (!entry || before === id) return entries;
  const rest = entries.filter((item) => item.id !== id);
  const moved = entry.stage === stage ? entry : { ...entry, stage, since: today };
  const at = before ? rest.findIndex((item) => item.id === before) : -1;
  return at < 0 ? [...rest, moved] : [...rest.slice(0, at), moved, ...rest.slice(at)];
}

/** Saving is a switch for a saved offer; an offer already applied to is never dropped by it. */
export function toggleSaved(entries: Entry[], offer: { id: string; title: string; company: string }, today = isoDay()): Entry[] {
  const entry = entries.find((item) => item.offer === offer.id);
  if (!entry) return [newEntry({ id: offer.id, offer: offer.id, title: offer.title, company: offer.company }, today), ...entries];
  return entry.stage === 'saved' ? entries.filter((item) => item !== entry) : entries;
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const text = (value: unknown, max: number) => (typeof value === 'string' ? value.slice(0, max) : '');
/** Only web links are kept: an imported file could carry a javascript: address. */
export const safeLink = (value: unknown) => {
  const link = text(value, 500).trim();
  return /^https?:\/\/\S+$/i.test(link) ? link : '';
};

export function parseEntries(value: unknown): Entry[] {
  const list = Array.isArray(value) ? value : value && typeof value === 'object' && Array.isArray((value as { entries?: unknown }).entries) ? (value as { entries: unknown[] }).entries : [];
  const seen = new Set<string>();
  return list.flatMap((raw): Entry[] => {
    if (!raw || typeof raw !== 'object') return [];
    const item = raw as Record<string, unknown>;
    const id = text(item.id, 80);
    const title = text(item.title, 120);
    if (!id || !title || seen.has(id)) return [];
    seen.add(id);
    const offer = text(item.offer, 80);
    return [{
      id, title, ...(offer ? { offer } : {}), company: text(item.company, 80), link: safeLink(item.link), pay: text(item.pay, 60), note: text(item.note, 2000),
      next: DAY.test(text(item.next, 10)) ? (item.next as string) : '',
      stage: STAGES.includes(item.stage as Stage) ? (item.stage as Stage) : 'saved',
      since: DAY.test(text(item.since, 10)) ? (item.since as string) : isoDay(),
    }];
  });
}
