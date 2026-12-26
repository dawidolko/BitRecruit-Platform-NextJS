"use client";

/*
 * Search state of the offers (filters, sorting, page) and its copy in the
 * address. Every change adds a history entry, and going back or forward reads
 * the state from the address again, so a filtered list can be shared and the
 * browser buttons work.
 *
 * The query string is read after hydration instead of through
 * useSearchParams, which would drop the whole page to a client-only render in
 * the static export and leave crawlers with no offers in the served HTML.
 *
 * The provider sits in the layout, because the header sets the same filters
 * as the panel beside the list.
 */
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import queryString from "query-string";

import { jumpToContent } from "@/utils/navigation";

export type SortTypes = "created_at" | "-created_at" | "salary" | "-salary";
export type EmploymentTypes = "b2b" | "uop";
export type ViewTypes = "grid" | "list";
export type ListFilter =
  | "categories"
  | "technologies"
  | "seniorities"
  | "workModes"
  | "cities"
  | "companies";

export type SearchFilters = Record<ListFilter, string[]> & {
  salary: { from: number | null; to: number | null };
  saved: boolean;
};

interface SearchState {
  page: number;
  sort: SortTypes | null;
  filters: SearchFilters;
}

interface JobOffersContextType extends SearchState {
  employmentType: EmploymentTypes;
  viewType: ViewTypes;
  setPage: (page: number) => void;
  setSort: (sort: string | null) => void;
  setFilters: (filters: Partial<SearchFilters>) => void;
  showOnly: (filters: Partial<SearchFilters>) => void;
  setEmploymentType: (type: string) => void;
  setViewType: (type: string) => void;
  hasFilters: () => boolean;
  hasFilter: (filter: keyof SearchFilters) => boolean;
  clearFilters: () => void;
  clearFilter: (filter: keyof SearchFilters) => void;
}

const listParams: Record<ListFilter, string> = {
  categories: "by_category",
  technologies: "by_technology",
  seniorities: "by_seniority",
  workModes: "by_remote",
  cities: "by_city",
  companies: "by_company",
};

const listFilters = Object.keys(listParams) as ListFilter[];

const emptyFilters: SearchFilters = {
  categories: [],
  technologies: [],
  seniorities: [],
  workModes: [],
  cities: [],
  companies: [],
  salary: { from: null, to: null },
  saved: false,
};

const emptySearch: SearchState = { page: 1, sort: null, filters: emptyFilters };

const toList = (value: unknown) =>
  Array.from(new Set([value].flat().filter(Boolean).map(String)));

const searchFromQuery = (search: string): SearchState => {
  const params = queryString.parse(search, { arrayFormat: "bracket" });
  const lists = Object.fromEntries(
    listFilters.map((filter) => [filter, toList(params[listParams[filter]])]),
  ) as Record<ListFilter, string[]>;

  return {
    page: Number(params.page) || 1,
    sort: (toList(params.sort)[0] as SortTypes) || null,
    filters: {
      ...lists,
      salary: {
        from: Number(params["by_salary[from]"]) || null,
        to: Number(params["by_salary[to]"]) || null,
      },
      saved: params.saved === "1",
    },
  };
};

export const searchToQuery = ({ page, sort, filters }: SearchState) =>
  queryString.stringify(
    {
      page: page > 1 ? page : null,
      sort,
      ...Object.fromEntries(
        listFilters.map((filter) => [listParams[filter], filters[filter]]),
      ),
      "by_salary[from]": filters.salary.from,
      "by_salary[to]": filters.salary.to,
      saved: filters.saved ? 1 : null,
    },
    { arrayFormat: "bracket", skipEmptyString: true, skipNull: true },
  );

const searchToUrl = (search: SearchState) => {
  const query = searchToQuery(search);
  return query ? `/?${query}` : "/";
};

export const filtersToUrl = (filters: Partial<SearchFilters>) =>
  searchToUrl({ ...emptySearch, filters: { ...emptyFilters, ...filters } });

const JobOffersContext = createContext<JobOffersContextType | undefined>(
  undefined,
);

const JobOffersProvider = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const [search, setSearch] = useState(emptySearch);
  const [employmentType, setEmploymentType] = useState<EmploymentTypes>("b2b");
  const [viewType, setViewType] = useState<ViewTypes>("grid");
  const jumpRequested = useRef(false);

  useEffect(() => {
    const readAddress = () =>
      setSearch(searchFromQuery(window.location.search));

    readAddress();
    window.addEventListener("popstate", readAddress);
    return () => window.removeEventListener("popstate", readAddress);
  }, [pathname]);

  useEffect(() => {
    if (!jumpRequested.current) return;
    jumpRequested.current = false;
    jumpToContent();
  }, [search]);

  const changeSearch = (next: SearchState) => {
    setSearch(next);
    const url = searchToUrl(next);
    if (url !== window.location.pathname + window.location.search) {
      window.history.pushState(null, "", url);
    }
  };

  const setFilters = (filters: Partial<SearchFilters>) =>
    changeSearch({
      ...search,
      page: 1,
      filters: { ...search.filters, ...filters },
    });

  const showOnly = (filters: Partial<SearchFilters>) => {
    jumpRequested.current = true;
    changeSearch({
      ...search,
      page: 1,
      filters: { ...emptyFilters, ...filters },
    });
  };

  const hasFilter = (filter: keyof SearchFilters) => {
    const { salary, saved, ...lists } = search.filters;
    if (filter === "salary") return Boolean(salary.from || salary.to);
    if (filter === "saved") return saved;
    return lists[filter].length > 0;
  };

  const value: JobOffersContextType = {
    ...search,
    employmentType,
    viewType,
    setPage: (page) => changeSearch({ ...search, page }),
    setSort: (sort) => changeSearch({ ...search, sort: sort as SortTypes }),
    setFilters,
    showOnly,
    setEmploymentType: (type) => setEmploymentType(type as EmploymentTypes),
    setViewType: (type) => setViewType(type as ViewTypes),
    hasFilters: () =>
      Boolean(search.sort) ||
      (Object.keys(emptyFilters) as Array<keyof SearchFilters>).some(hasFilter),
    hasFilter,
    clearFilters: () => changeSearch(emptySearch),
    clearFilter: (filter) => setFilters({ [filter]: emptyFilters[filter] }),
  };

  return (
    <JobOffersContext.Provider value={value}>
      {children}
    </JobOffersContext.Provider>
  );
};

const useJobOffers = () => {
  const context = useContext(JobOffersContext);

  if (context === undefined) {
    throw new Error("useJobOffers hook must be used within a JobOffersProvider");
  }

  return context;
};

export { JobOffersProvider, useJobOffers };
