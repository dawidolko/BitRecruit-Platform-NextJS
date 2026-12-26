"use client";

/*
 * Link to the home page that always lands at its top, with no filters set.
 *
 * A plain <Link href="/"> is not enough: when the visitor is already on "/",
 * with filters in the query string, Next.js does not navigate, so the page
 * stays where it was. Clearing the filters adds a history entry, so going
 * back returns to the filtered list.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { useJobOffers } from "@/providers/JobOffersContext";
import { isPlainClick, scrollToTop } from "@/utils/navigation";

type HomeLinkProps = {
  className?: string;
  ariaLabel?: string;
  onChoose?: () => void;
  children: ReactNode;
};

export default function HomeLink({
  className,
  ariaLabel,
  onChoose,
  children,
}: HomeLinkProps) {
  const pathname = usePathname();
  const { clearFilters } = useJobOffers();

  return (
    <Link
      href="/"
      className={className}
      aria-label={ariaLabel}
      onClick={(event) => {
        if (!isPlainClick(event)) return;
        onChoose?.();
        if (pathname !== "/") return;
        event.preventDefault();
        clearFilters();
        scrollToTop();
      }}
    >
      {children}
    </Link>
  );
}
