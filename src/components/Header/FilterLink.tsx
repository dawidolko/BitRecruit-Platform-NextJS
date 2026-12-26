"use client";

/*
 * A menu entry that shows only the offers matching its filters. It is a real
 * link to the filtered address, so it can be copied or opened in a new tab,
 * and it works from pages other than the list. On the list itself the filters
 * change in place, without loading the page again.
 */
import { forwardRef, type ComponentPropsWithoutRef } from "react";

import {
  filtersToUrl,
  useJobOffers,
  type SearchFilters,
} from "@/providers/JobOffersContext";
import { isPlainClick } from "@/utils/navigation";

type FilterLinkProps = Omit<
  ComponentPropsWithoutRef<"a">,
  "href" | "onClick"
> & {
  filters: Partial<SearchFilters>;
  onChoose?: () => void;
};

const FilterLink = forwardRef<HTMLAnchorElement, FilterLinkProps>(
  function FilterLink({ filters, onChoose, children, ...props }, ref) {
    const { showOnly } = useJobOffers();

    return (
      <a
        {...props}
        ref={ref}
        href={`${filtersToUrl(filters)}#main-start`}
        onClick={(event) => {
          if (!isPlainClick(event)) return;
          onChoose?.();
          if (window.location.pathname !== "/") return;
          event.preventDefault();
          showOnly(filters);
        }}
      >
        {children}
      </a>
    );
  },
);

export default FilterLink;
