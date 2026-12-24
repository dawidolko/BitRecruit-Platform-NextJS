/* Invented companies behind the sample offers. Their marks are drawn in components/CompanyMark.tsx. */
import type { Company } from './types';

const list: Company[] = [
  { id: 'lumbrix', name: 'Lumbrix', people: '120', about: { en: 'Software that reads energy meters', pl: 'Oprogramowanie do odczytu liczników energii' } },
  { id: 'ostoja', name: 'Ostoja Pay', people: '340', about: { en: 'Payments for small shops', pl: 'Płatności dla małych sklepów' } },
  { id: 'fernloop', name: 'Fernloop', people: '65', about: { en: 'An online shop with plants', pl: 'Sklep internetowy z roślinami' } },
  { id: 'kartezja', name: 'Kartezja', people: '210', about: { en: 'Maps and delivery routes', pl: 'Mapy i trasy dostaw' } },
  { id: 'northquill', name: 'Northquill', people: '48', about: { en: 'Tools for publishers', pl: 'Narzędzia dla wydawców' } },
  { id: 'medyana', name: 'Medyana', people: '180', about: { en: 'Software for clinics', pl: 'Oprogramowanie dla przychodni' } },
  { id: 'zwrotnica', name: 'Zwrotnica', people: '95', about: { en: 'Train tickets and timetables', pl: 'Bilety i rozkłady kolejowe' } },
  { id: 'bitnia', name: 'Bitnia', people: '75', about: { en: 'A software house', pl: 'Software house' } },
  { id: 'halvard', name: 'Halvard Labs', people: '55', about: { en: 'Security testing and monitoring', pl: 'Testy i monitoring bezpieczeństwa' } },
  { id: 'plonek', name: 'Plonek', people: '40', about: { en: 'Field sensors for farms', pl: 'Czujniki polowe dla gospodarstw' } },
  { id: 'tessera', name: 'Tessera Studio', people: '32', about: { en: 'A product design studio', pl: 'Studio projektowania produktów' } },
  { id: 'okon', name: 'Okoń Mobile', people: '28', about: { en: 'Mobile apps for city services', pl: 'Aplikacje mobilne dla miast' } },
  { id: 'gridwell', name: 'Gridwell', people: '150', about: { en: 'Cloud hosting', pl: 'Hosting w chmurze' } },
  { id: 'sownik', name: 'Sownik', people: '88', about: { en: 'Online courses for schools', pl: 'Kursy internetowe dla szkół' } },
];

export const COMPANIES: ReadonlyMap<string, Company> = new Map(list.map((company) => [company.id, company]));
export const companyName = (id: string) => COMPANIES.get(id)?.name ?? id;
