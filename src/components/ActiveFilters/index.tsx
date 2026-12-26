"use client";

/*
 * One line above the offers with their number and the filters in force, each
 * with a button that removes it. On a phone the filter groups are hidden, so
 * this line is the only place that says why the list is short.
 *
 * The status element stays in the page while no filter is set: a live region
 * has to exist before its text changes, or screen readers stay silent.
 * Removing a filter moves focus to the list, because the pressed button is
 * gone.
 */
import { Button } from "@mantine/core";
import { IconX } from "@tabler/icons-react";

import {
  useJobOffers,
  type ListFilter,
  type SearchFilters,
} from "@/providers/JobOffersContext";
import {
  getCategories,
  getCities,
  getCompanies,
  getSeniorities,
  getTechnologies,
  getWorkModes,
  type FilterOption,
} from "@/services/jobOffersService";
import { focusContent } from "@/utils/navigation";

import s from "./styles.module.scss";

const optionLists: Array<[ListFilter, FilterOption[]]> = [
  ["categories", getCategories()],
  ["technologies", getTechnologies()],
  ["seniorities", getSeniorities()],
  ["workModes", getWorkModes()],
  ["cities", getCities()],
  ["companies", getCompanies()],
];

type Chip = { key: string; label: string; without: Partial<SearchFilters> };

export default function ActiveFilters({ count }: { count: number }) {
  const { filters, setFilters } = useJobOffers();
  const { from, to } = filters.salary;

  const chips: Chip[] = optionLists.flatMap(([filter, options]) =>
    filters[filter].map((name) => ({
      key: `${filter}-${name}`,
      label: options.find((option) => option.name === name)?.label ?? name,
      without: {
        [filter]: filters[filter].filter((current) => current !== name),
      },
    })),
  );

  if (from || to) {
    chips.push({
      key: "salary",
      label: to ? `${from ?? 0} - ${to} PLN` : `From ${from} PLN`,
      without: { salary: { from: null, to: null } },
    });
  }

  if (filters.saved) {
    chips.push({ key: "saved", label: "Saved", without: { saved: false } });
  }

  const active = chips.length > 0;

  return (
    <div className={active ? s.bar : undefined}>
      <p role="status" className={s.count}>
        {active && `${count} ${count === 1 ? "offer" : "offers"}`}
      </p>
      {chips.map((chip) => (
        <Button
          key={chip.key}
          color="gray"
          size="compact-sm"
          variant="outline"
          rightSection={<IconX size={14} aria-hidden="true" />}
          aria-label={`${chip.label}, remove filter`}
          onClick={() => {
            setFilters(chip.without);
            focusContent();
          }}
        >
          {chip.label}
        </Button>
      ))}
    </div>
  );
}
