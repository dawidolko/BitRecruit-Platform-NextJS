/* Shared types of the job board: offers, filters, tracker entries and the two languages. */
export type Locale = 'en' | 'pl';
export type Two = Record<Locale, string>;

export type RoleId = 'frontend' | 'backend' | 'fullstack' | 'mobile' | 'devops' | 'data' | 'qa' | 'security' | 'design' | 'pm';
export type Mode = 'remote' | 'hybrid' | 'office';
export type Contract = 'b2b' | 'uop';
export type Level = 1 | 2 | 3 | 4;
/** Monthly amounts in PLN: net invoice for B2B, gross pay for an employment contract. */
export type Pay = readonly [from: number, to: number];

export interface Company { id: string; name: string; about: Two; people: string }

export interface Offer {
  id: string;
  title: string;
  company: string;
  role: RoleId;
  level: Level;
  mode: Mode;
  city: string;
  must: string[];
  nice: string[];
  b2b?: Pay;
  uop?: Pay;
  /** Age in days. Offers are samples, so their dates are counted back from today and never go stale. */
  days: number;
  about: Two;
}
