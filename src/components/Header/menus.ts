/*
 * Entries of the two dropdowns, built from the offers themselves, so every
 * entry leads to at least one offer. Careers shows the groups with the most
 * offers; the rest is in the filter panel. Companies are split
 * alphabetically into three columns of similar height.
 */
import type { ListFilter } from "@/providers/JobOffersContext";
import {
  getCategories,
  getCities,
  getCompanies,
  getTechnologies,
  type FilterOption,
} from "@/services/jobOffersService";

const ENTRIES_PER_COLUMN = 9;
const COMPANY_COLUMNS = 3;

type MenuColumn = {
  label: string;
  filter: ListFilter;
  options: FilterOption[];
};

export type Menu = { id: string; label: string; columns: MenuColumn[] };

const mostOffers = (options: FilterOption[]) =>
  options
    .filter((option) => option.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, ENTRIES_PER_COLUMN);

const companyColumns = (): MenuColumn[] => {
  const companies = getCompanies();
  const size = Math.ceil(companies.length / COMPANY_COLUMNS);

  return Array.from({ length: COMPANY_COLUMNS }, (_, i) =>
    companies.slice(i * size, (i + 1) * size),
  )
    .filter((options) => options.length > 0)
    .map((options) => {
      const first = options[0].label[0];
      const last = options[options.length - 1].label[0];
      return {
        label: `Companies ${first === last ? first : `${first} to ${last}`}`,
        filter: "companies",
        options,
      };
    });
};

export const menus: Menu[] = [
  {
    id: "careers",
    label: "Careers",
    columns: [
      {
        label: "Categories",
        filter: "categories",
        options: mostOffers(getCategories()),
      },
      {
        label: "Technologies",
        filter: "technologies",
        options: mostOffers(getTechnologies()),
      },
      {
        label: "Locations",
        filter: "cities",
        options: mostOffers(getCities()),
      },
    ],
  },
  { id: "companies", label: "Companies", columns: companyColumns() },
];
