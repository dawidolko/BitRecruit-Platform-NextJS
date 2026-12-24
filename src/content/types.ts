/* The shape of a page about a technology or a role: what is asked for, how it is checked and how to show it. */
import type { IconName } from '@/components/ui/Icon';

export interface Topic {
  /** Without the site name; the phrase people search for comes first. */
  title: string;
  description: string;
  h1: string;
  intro: string[];
  /** Junior, mid and senior: what adverts ask for and what proves it. */
  levels: [knows: string, shows: string][];
  questions: [question: string, answer: string][];
  advert: string;
  project: string;
  faq: [question: string, answer: string][];
}
export interface GuideSection { h: string; p?: string[]; list?: string[]; table?: { head: string[]; rows: string[][] } }
export interface Guide {
  title: string; description: string; h1: string; short: string; icon: IconName; lead: string;
  sections: GuideSection[];
  faq: [string, string][];
  action: { text: string; label: string; page: 'offers' | 'compare' | 'tracker' | 'calculator'; query?: string };
}
