/*
 * Moving around the single page of the site: telling a plain click from one
 * that opens a new tab, and jumping to the offers or to the top.
 *
 * jumpToContent aims at #main-start, the first content below the hero. The
 * start of <main> lies around the header and the hero, so keyboard users
 * would still have to scroll down to the offers. #main-content is the
 * fallback for pages without that marker.
 *
 * scrollToTop addresses every candidate, because the scrolling element here
 * can be <body>, where window.scrollTo() has no effect. An element that does
 * not scroll ignores the call.
 */
import type { MouseEvent } from "react";

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

export const isPlainClick = (event: MouseEvent) =>
  !event.defaultPrevented &&
  !event.metaKey &&
  !event.ctrlKey &&
  !event.shiftKey &&
  !event.altKey &&
  event.button === 0;

const contentTarget = () =>
  document.getElementById("main-start") ||
  document.getElementById("main-content");

export const focusContent = () =>
  contentTarget()?.focus({ preventScroll: true });

export const jumpToContent = () => {
  const target = contentTarget();
  if (!target) return false;

  target.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  return true;
};

export const scrollToTop = () => {
  const options: ScrollToOptions = { top: 0, behavior: scrollBehavior() };
  document.body.scrollTo(options);
  document.documentElement.scrollTo(options);
  window.scrollTo(options);
};
