'use client';
/* The visitor's set of skills: a picker with search in a window, and the hook that reads the set everywhere. */
import { useMemo, useState } from 'react';
import { fold } from '@/lib/search';
import { COMMON_SKILLS, EXAMPLE_SKILLS, SKILLS, labelOf, skillLabel } from '@/lib/skills';
import { skillStore, toggleSkill } from '@/lib/store';
import type { Locale } from '@/lib/types';
import { UI } from '@/lib/ui';
import { TechIcon } from './marks';
import { Button } from './ui/Button';
import { Combobox, type Choice } from './ui/Combobox';
import { Dialog } from './ui/Dialog';
import { Icon } from './ui/Icon';

/** `example` is true until somebody chooses skills of their own. */
export function useSkills() {
  const stored = skillStore.use();
  const skills = useMemo(() => new Set(stored ?? EXAMPLE_SKILLS), [stored]);
  return { skills, example: stored === null };
}

export function SkillToggle({ id, on, locale }: { id: string; on: boolean; locale: Locale }) {
  return <button type="button" className={`skill${on ? ' on' : ''}`} aria-pressed={on} onClick={() => toggleSkill(id)}><TechIcon id={id} size={20} />{skillLabel(id, locale)}{on && <Icon name="check" size={16} />}</button>;
}

export function SkillSearch({ locale, skills }: { locale: Locale; skills: ReadonlySet<string> }) {
  const t = UI[locale];
  const [text, setText] = useState('');
  const choices = useMemo<Choice[]>(() => {
    const q = fold(text.trim());
    return [...SKILLS.values()]
      .filter((skill) => !skills.has(skill.id) && (!q || fold(`${skill.label} ${skill.pl ?? ''} ${skill.also ?? ''}`).split(' ').some((word) => word.startsWith(q)) || fold(labelOf(skill, locale)).startsWith(q)))
      .slice(0, 8).map((skill) => ({ key: skill.id, label: labelOf(skill, locale), lead: <TechIcon id={skill.id} size={24} /> }));
  }, [text, skills, locale]);
  return <Combobox label={t.addSkill} placeholder={t.skillPlaceholder} value={text} onValue={setText} choices={choices} onPick={(choice) => { toggleSkill(choice.key); setText(''); }} icon="plus" size={40} clearLabel={t.clear} empty={t.noSkill} />;
}

export function SkillDialog({ locale, open, onClose }: { locale: Locale; open: boolean; onClose: () => void }) {
  const t = UI[locale];
  const { skills } = useSkills();
  return (
    <Dialog open={open} onClose={onClose} title={t.mySkillsEdit} closeLabel={t.close} foot={<><Button look="quiet" disabled={!skills.size} onClick={() => skillStore.set([])}>{t.startAgain}</Button><Button look="main" onClick={onClose}>{t.done}</Button></>}>
      <div className="stack">
        <p className="muted">{t.mySkillsNote}</p>
        <SkillSearch locale={locale} skills={skills} />
        <div><h3 className="lab">{t.chosen}</h3><div className="skillset">{skills.size ? [...skills].map((id) => <SkillToggle key={id} id={id} on locale={locale} />) : <p className="muted">{t.noneChosen}</p>}</div></div>
        <div><h3 className="lab">{t.common}</h3><div className="skillset">{COMMON_SKILLS.filter((id) => !skills.has(id)).map((id) => <SkillToggle key={id} id={id} on={false} locale={locale} />)}</div></div>
      </div>
    </Dialog>
  );
}
