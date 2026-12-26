/*
 * Card of one offer. Sample offers have no page of their own, so the card is
 * not a link; its only control saves the offer on this device. The posted
 * date shows day and month only, since a year or "2 years ago" would tell the
 * reader nothing about sample data.
 *
 * In the list of saved offers a card disappears together with the pressed
 * button, so focus moves to the list instead of being lost.
 */
import dayjs from "dayjs";
import {
  IconBookmark,
  IconBookmarkFilled,
  IconCalendar,
  IconDeviceLaptop,
} from "@tabler/icons-react";

import { technologies as t } from "@/utils/technologies";
import { seniorityLevelToText, remoteToText } from "@/utils/jobOffers";
import { focusContent } from "@/utils/navigation";
import { useSavedOffers } from "@/utils/savedOffers";
import { useJobOffers } from "@/providers/JobOffersContext";

import Salary from "@/components/JobOfferSalary";

import s from "./styles.module.scss";

function PostedDate({ date }: { date: string }) {
  return <>Posted {dayjs(date.slice(0, 10)).format("D MMMM")}</>;
}

function UkraineFlag() {
  return (
    <svg width="15" height="10" viewBox="0 0 3 2" role="img" aria-label="Open to candidates from Ukraine">
      <rect width="3" height="1" fill="#0057b7" />
      <rect y="1" width="3" height="1" fill="#ffd700" />
    </svg>
  );
}

function SaveButton({ id, name }: { id: string; name: string }) {
  const { savedIds, toggleSaved } = useSavedOffers();
  const { filters } = useJobOffers();
  const saved = savedIds.includes(id);
  const Icon = saved ? IconBookmarkFilled : IconBookmark;

  return (
    <button
      type="button"
      className={`${s.save} ${saved ? s.saveActive : ""}`}
      aria-label={saved ? `Saved, remove: ${name}` : `Save: ${name}`}
      onClick={() => {
        toggleSaved(id);
        if (filters.saved) focusContent();
      }}>
      <Icon size={12} aria-hidden="true" /> {saved ? "Saved" : "Save"}
    </button>
  );
}

export default function JobOffer({ offer }: { offer: any }) {
  const technologyIcon = t[offer.technology.name]
    ? t[offer.technology.name].icon
    : "devicon";
  const technologyBg = t[offer.technology.name]
    ? t[offer.technology.name].color
    : "#858585";
  const devicon = `devicon-${technologyIcon}-plain`;

  return (
    <div className={s.offer}>
      <div className={s.offerHeader}>
        <div className={s.headerLeft}>
          <div
            className={s.technologyIcon}
            style={{ background: technologyBg }}>
            <i className={devicon} aria-hidden="true"></i>
          </div>
          <div>
            <h2 className={s.title}>{offer.title}</h2>
            <p className={s.company}>{offer.company}</p>
          </div>
        </div>
        <div className={s.headerRight}>
          {offer["ua_supported"] ? <UkraineFlag /> : ""}
          <SaveButton
            id={offer.id}
            name={`${offer.title}, ${offer.company}`}
          />
        </div>
      </div>
      <div className={s.salaries}>
        <div className={s.seniority}>
          {seniorityLevelToText(offer.seniority)}
        </div>
        <Salary contracts={offer.contracts} />
      </div>
      <div className={s.offerInfo}>
        <p className={s.postedDate}>
          <IconCalendar size={14} /> <PostedDate date={offer["created_at"]} />
        </p>
        <p className={s.remote}>
          <IconDeviceLaptop size={14} />{" "}
          <span className={s.remoteText}>
            {offer.remote === 0 ? "" : `${offer.city} | `}
            {remoteToText(offer.remote)} | Full-Time
          </span>
        </p>
      </div>
    </div>
  );
}
