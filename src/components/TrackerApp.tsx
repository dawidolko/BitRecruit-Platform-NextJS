'use client';
/* The application board: columns by stage, moved by dragging, by a menu or with arrow keys on the handle. Everything stays in this browser. */
import { useRef, useState } from 'react';
import { OFFER_BY_ID } from '@/lib/offers';
import { itemPath } from '@/lib/routes';
import { trackerStore } from '@/lib/store';
import { daysBetween, isoDay, moveEntry, newEntry, parseEntries, safeLink, STAGES, type Entry, type Stage } from '@/lib/tracker';
import type { Locale } from '@/lib/types';
import { UI } from '@/lib/ui';
import { CompanyMark } from './marks';
import { Button } from './ui/Button';
import { Dialog } from './ui/Dialog';
import { TextArea, TextField } from './ui/Fields';
import { Icon } from './ui/Icon';
import { Menu } from './ui/Menu';
import { Select } from './ui/Select';
import { toast } from './ui/Toast';

const shift = (days: number) => { const date = new Date(); date.setDate(date.getDate() + days); return isoDay(date); };
/** The example uses offers of this board, so nobody mistakes it for real applications. */
const exampleEntries = (locale: Locale): Entry[] => ([
  ['nextjs-developer-bitnia', 'saved', 0, 0, ''],
  ['frontend-developer-fernloop', 'applied', -4, 0, locale === 'pl' ? 'CV wysłane przez formularz, odpowiedź ma przyjść w tydzień.' : 'CV sent through the form, an answer is due within a week.'],
  ['vue-developer-sownik', 'applied', -17, 0, locale === 'pl' ? 'Cisza. Napisać krótkie przypomnienie.' : 'Silence. Send a short reminder.'],
  ['senior-react-developer-ostoja-pay', 'interview', -2, 3, locale === 'pl' ? 'Rozmowa o moim kodzie. Przygotować projekt z koszykiem.' : 'A talk about my code. Prepare the basket project.'],
  ['fullstack-typescript-developer-kartezja', 'offer', -1, 5, locale === 'pl' ? 'Odpowiedź do piątku. Zapytać o płatne dni wolne na B2B.' : 'Answer by Friday. Ask about paid days off on B2B.'],
] as const).map(([id, stage, since, next, note]) => {
  const offer = OFFER_BY_ID.get(id)!;
  return newEntry({ id, offer: id, title: offer.title, company: { bitnia: 'Bitnia', fernloop: 'Fernloop', sownik: 'Sownik', ostoja: 'Ostoja Pay', kartezja: 'Kartezja' }[offer.company] ?? offer.company, stage, since: shift(since), next: next ? shift(next) : '', note });
});

function EntryForm({ entry, locale, onClose }: { entry: Entry | 'new' | null; locale: Locale; onClose: () => void }) {
  const t = UI[locale];
  const existing = entry && entry !== 'new' ? entry : null;
  const [draft, setDraft] = useState<Entry>(() => existing ?? newEntry({ id: '', stage: 'applied' }));
  const [tried, setTried] = useState(false);
  const field = (key: 'title' | 'company' | 'link' | 'pay' | 'next' | 'note') => ({ value: draft[key], onChange: (event: { target: { value: string } }) => setDraft({ ...draft, [key]: event.target.value }) });
  const titleError = tried && !draft.title.trim() ? t.titleError : undefined;
  const linkError = tried && draft.link.trim() && !safeLink(draft.link) ? t.linkError : undefined;
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setTried(true);
    if (!draft.title.trim() || (draft.link.trim() && !safeLink(draft.link))) return;
    const clean = { ...draft, title: draft.title.trim(), company: draft.company.trim(), link: safeLink(draft.link) };
    trackerStore.set((now) => {
      if (!existing) return [...now, { ...clean, id: `own-${Date.now().toString(36)}`, since: isoDay() }];
      const updated = now.map((item) => (item.id === clean.id ? { ...clean, stage: item.stage, since: item.since } : item));
      return clean.stage === existing.stage ? updated : moveEntry(updated, clean.id, clean.stage);
    });
    onClose();
  };
  return (
    <form id="entry-form" className="stack" onSubmit={submit} noValidate>
      <TextField label={t.title} required error={titleError} {...field('title')} />
      <div className="pairfields"><TextField label={t.company} {...field('company')} /><TextField label={t.payField} {...field('pay')} /></div>
      <TextField label={t.link} type="url" inputMode="url" placeholder="https://" error={linkError} {...field('link')} />
      <div className="pairfields"><Select label={t.stage} value={draft.stage} options={STAGES.map((value) => ({ value, label: t.stages[value] }))} onChange={(stage) => setDraft({ ...draft, stage })} /><TextField label={t.nextStep} type="date" {...field('next')} /></div>
      <TextArea label={t.note} {...field('note')} />
    </form>
  );
}

export function TrackerApp({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const entries = trackerStore.use();
  const [form, setForm] = useState<Entry | 'new' | null>(null);
  const [over, setOver] = useState<Stage | null>(null);
  const [dragged, setDragged] = useState<string | null>(null);
  const file = useRef<HTMLInputElement>(null);
  const today = isoDay();
  const live = entries.filter((entry) => entry.stage !== 'closed');

  const undoable = (text: string, next: (now: Entry[]) => Entry[]) => { const before = trackerStore.get(); trackerStore.set(next); toast(text, { label: t.undo, run: () => trackerStore.set(before) }); };
  const move = (entry: Entry, stage: Stage, before?: string) => {
    trackerStore.set((now) => moveEntry(now, entry.id, stage, before));
    if (stage !== entry.stage) toast(t.moved(entry.title, t.stages[stage]));
  };
  const remove = (entry: Entry) => undoable(t.deleted, (now) => now.filter((item) => item.id !== entry.id));
  const download = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ app: 'BitRecruit', version: 1, entries }, null, 2)], { type: 'application/json' }));
    Object.assign(document.createElement('a'), { href: url, download: `bitrecruit-${today}.json` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const load = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const picked = event.target.files?.[0];
    event.target.value = '';
    if (!picked) return;
    try {
      const loaded = parseEntries(JSON.parse(await picked.text()));
      if (!loaded.length) throw new Error('empty');
      const ids = new Set(loaded.map((entry) => entry.id));
      undoable(t.imported(loaded.length), (now) => [...now.filter((entry) => !ids.has(entry.id)), ...loaded]);
    } catch { toast(t.importError); }
  };
  const drop = (stage: Stage, before?: string) => (event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
    const entry = entries.find((item) => item.id === dragged);
    if (entry) move(entry, stage, before);
    setOver(null);
    setDragged(null);
  };
  const onGrip = (entry: Entry) => (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    const stage = step && STAGES[STAGES.indexOf(entry.stage) + step];
    if (!stage) return;
    event.preventDefault();
    move(entry, stage);
    requestAnimationFrame(() => document.querySelector<HTMLElement>(`[data-entry="${CSS.escape(entry.id)}"] .grip`)?.focus());
  };

  const card = (entry: Entry) => {
    const offer = entry.offer ? OFFER_BY_ID.get(entry.offer) : undefined;
    const left = entry.next ? daysBetween(today, entry.next) : null;
    const age = Math.max(0, daysBetween(entry.since, today));
    return (
      <article key={entry.id} data-entry={entry.id} className={`entry${dragged === entry.id ? ' dragged' : ''}`} draggable onDragStart={(event) => { event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', entry.title); setDragged(entry.id); }} onDragEnd={() => { setDragged(null); setOver(null); }} onDragOver={(event) => event.preventDefault()} onDrop={drop(entry.stage, entry.id)}>
        <div className="entryhead">
          <CompanyMark id={offer?.company} name={entry.company || entry.title} size={32} />
          <div><h3>{offer ? <a href={itemPath('offer', offer.id, locale)}>{entry.title}</a> : entry.title}</h3><p className="muted">{entry.company}{offer && <span className="exampletag">{t.exampleBadge}</span>}</p></div>
        </div>
        {entry.pay && <p className="small">{entry.pay}</p>}
        {entry.note && <p className="entrynote">{entry.note}</p>}
        <p className="entrydates">{left !== null && <span className={`due${left <= 0 ? ' now' : ''}`}><Icon name="calendarEvent" size={16} />{t.nextIn(left)}</span>}<span className={`muted${entry.stage === 'applied' && age > 14 ? ' late' : ''}`}>{t.since(age)}</span></p>
        <div className="entryacts">
          <button type="button" className="btn quiet s32 only grip" aria-label={`${t.drag}: ${entry.title}, ${t.stages[entry.stage]}`} onKeyDown={onGrip(entry)}><Icon name="gripVertical" size={18} /></button>
          <Button look="quiet" size={32} icon="pencil" onClick={() => setForm(entry)}>{t.edit}</Button>
          <Menu size={32} label={`${t.more}: ${entry.title}`} items={[
            ...STAGES.filter((stage) => stage !== entry.stage).map((stage) => ({ label: `${t.moveTo}: ${t.stages[stage]}`, icon: 'arrowRight' as const, onSelect: () => move(entry, stage) })), 'line' as const,
            ...(entry.link ? [{ label: t.open2, icon: 'externalLink' as const, href: entry.link, external: true }] : []),
            { label: t.remove, icon: 'trash' as const, danger: true, onSelect: () => remove(entry) },
          ]} />
        </div>
      </article>
    );
  };

  return (
    <div className="tracker">
      <div className="trackbar">
        <dl className="tally">
          <div><dt>{t.active}</dt><dd>{live.length}</dd></div>
          <div><dt>{t.planned}</dt><dd>{live.filter((entry) => entry.next && entry.next >= today).length}</dd></div>
          <div><dt>{t.waiting}</dt><dd>{live.filter((entry) => entry.stage === 'applied' && daysBetween(entry.since, today) > 14).length}</dd></div>
        </dl>
        <div className="row">
          <Button look="main" icon="plus" onClick={() => setForm('new')}>{t.add}</Button>
          <Menu size={40} label={t.more} items={[
            { label: t.export, icon: 'download', disabled: !entries.length, onSelect: download },
            { label: t.import, icon: 'upload', onSelect: () => file.current?.click() },
            { label: t.loadExample, icon: 'bulb', onSelect: () => undoable(t.exampleLoaded, (now) => [...now, ...exampleEntries(locale).filter((entry) => !now.some((item) => item.id === entry.id))]) }, 'line',
            { label: t.clearBoard, icon: 'trash', danger: true, disabled: !entries.length, onSelect: () => undoable(t.cleared, () => []) },
          ]} />
          <input ref={file} type="file" accept="application/json,.json" className="sr" tabIndex={-1} aria-hidden="true" onChange={load} />
        </div>
      </div>
      {!entries.length && (
        <div className="trackempty"><div><h2>{t.trackerEmpty}</h2><p className="muted">{t.trackerEmptyText}</p></div><Button icon="bulb" onClick={() => undoable(t.exampleLoaded, () => exampleEntries(locale))}>{t.loadExample}</Button></div>
      )}
      <div className="columns">
        {STAGES.map((stage) => {
          const list = entries.filter((entry) => entry.stage === stage);
          return (
            <section key={stage} className={`column in-${stage}${over === stage ? ' over' : ''}${list.length ? '' : ' bare'}`} aria-labelledby={`col-${stage}`} onDragOver={(event) => { event.preventDefault(); if (over !== stage) setOver(stage); }} onDrop={drop(stage)}>
              <div className="columnhead"><h2 id={`col-${stage}`}>{t.stages[stage]}</h2><span className="count">{list.length}</span></div>
              {list.map(card)}
              {!list.length && <p className="columnempty">{dragged ? t.emptyLane : t.emptyBoard}</p>}
            </section>
          );
        })}
      </div>
      <p className="hint ondevice"><Icon name="shieldCheck" size={18} />{t.onDevice}</p>
      <Dialog open={form !== null} onClose={() => setForm(null)} title={form === 'new' ? t.add : t.editEntry} closeLabel={t.close} foot={<><Button look="quiet" onClick={() => setForm(null)}>{t.cancel}</Button><Button look="main" type="submit" form="entry-form">{t.save}</Button></>}>
        <EntryForm entry={form} locale={locale} onClose={() => setForm(null)} />
      </Dialog>
    </div>
  );
}
