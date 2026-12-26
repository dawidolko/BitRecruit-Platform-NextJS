"use client";

/*
 * Skip link, the first focusable element of every page: takes keyboard and
 * screen reader users past the header navigation to the offers.
 */
import { jumpToContent } from "@/utils/navigation";

export default function SkipLink() {
  return (
    <a
      href="#main-content"
      className="skip-link"
      onClick={(event) => {
        if (jumpToContent()) event.preventDefault();
      }}
    >
      Skip to main content
    </a>
  );
}
