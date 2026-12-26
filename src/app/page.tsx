"use client";

/*
 * The only page: hero, filters and the list of offers. The list is filtered
 * from the state in the context and not from the address, so the exported
 * HTML already holds the first page of offers.
 *
 * #main-start marks the first content below the hero. The skip link and the
 * menu entries go there.
 */
import ActiveFilters from "@/components/ActiveFilters";
import Hero from "@/components/Hero";
import Filters from "@/components/Filters";
import JobOffersPagination from "@/components/JobOffersPagination";
import JobOffersHeader from "@/components/JobOffersHeader";
import JobOffers from "@/components/JobOffers";

import { getJobOffers } from "@/services/jobOffersService";
import { searchToQuery, useJobOffers } from "@/providers/JobOffersContext";
import { useSavedOffers } from "@/utils/savedOffers";

import s from "./styles.module.scss";

export default function Page() {
  return (
    <main id="main-content" tabIndex={-1} className={s.pageMain}>
      <div className={`container-lg ${s.pageContent}`}>
        <Hero />
        <div id="main-start" tabIndex={-1} className={`${s.main}`}>
          <Filters />
          <div className={s.offers}>
            <JobOffersHeader />
            <JobOffersContent />
          </div>
        </div>
      </div>
    </main>
  );
}

function JobOffersContent() {
  const { page, sort, filters } = useJobOffers();
  const { savedIds } = useSavedOffers();

  const queryParams = new URLSearchParams(
    searchToQuery({ page, sort, filters }),
  );
  if (filters.saved) {
    savedIds.forEach((id) => queryParams.append("by_id[]", id));
  }

  const { data, pages, count, currentPage } = getJobOffers(queryParams);
  const nothingSaved = filters.saved && savedIds.length === 0;

  return (
    <>
      <ActiveFilters count={count} />
      {data.length > 0 ? (
        <>
          <JobOffers data={data} />
          <JobOffersPagination pages={pages} currentPage={currentPage} />
        </>
      ) : (
        <div className={s.offersLoader}>
          <p style={{ color: "#a8a29e" }}>
            {nothingSaved
              ? "Nothing saved yet. Press Save on an offer to keep it here, on this device."
              : "No offers found matching your criteria."}
          </p>
        </div>
      )}
    </>
  );
}
