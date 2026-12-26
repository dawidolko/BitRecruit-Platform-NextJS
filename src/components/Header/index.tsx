"use client";

/*
 * Top navigation. Every entry sets filters of the offer list or goes home.
 *
 * On a wide screen a dropdown opens when the mouse enters it, and on click,
 * tap, Enter or Space. A click keeps a dropdown opened by hover instead of
 * closing it at once. The trigger opens it and not the whole item: after a
 * choice the browser can still count the pointer as inside the item, and
 * would not report entering it again. Escape, a click elsewhere, moving focus away or
 * choosing an entry closes it.
 *
 * Below 900 px the navigation is a drawer and the dropdowns are sections that
 * open on click only. They ignore hover and focus there, because a section
 * that opens or closes between press and release moves the entry from under
 * the finger.
 */
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { IconChevronDown } from "@tabler/icons-react";
import { Button } from "@mantine/core";

import NavSupport, { NavSupportMenu } from "@/components/NavSupport";
import { useSavedOffers } from "@/utils/savedOffers";

import FilterLink from "./FilterLink";
import HomeLink from "./HomeLink";
import { menus } from "./menus";

import s from "./styles.module.scss";

const isWide = () => window.matchMedia("(min-width: 900px)").matches;

export default function Header() {
  const { savedIds } = useSavedOffers();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pinned = useRef(false);
  const nav = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);

  const showMenu = (id: string | null, pin = false) => {
    pinned.current = pin;
    setOpenMenu(id);
  };

  const closeAll = () => {
    showMenu(null);
    setDrawerOpen(false);
  };

  useEffect(() => {
    if (!openMenu && !drawerOpen) return undefined;

    const onClick = (event: MouseEvent) => {
      if (!nav.current?.contains(event.target as Node)) closeAll();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (openMenu) {
        const trigger = document.getElementById(`${openMenu}-trigger`);
        if (trigger?.parentElement?.contains(document.activeElement)) {
          trigger.focus();
        }
        showMenu(null);
        return;
      }
      setDrawerOpen(false);
      burger.current?.focus();
    };

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu, drawerOpen]);

  return (
    <header className={s.header}>
      <nav className={`container-lg ${s.nav}`} aria-label="Main" ref={nav}>
        <HomeLink
          className={s.logoLink}
          ariaLabel="BitRecruit home page"
          onChoose={closeAll}
        >
          <Image
            src="/logo.svg"
            alt=""
            width="180"
            height="50"
            className={s.logo}
          />
        </HomeLink>

        <button
          type="button"
          className={s.burger}
          aria-label="Menu"
          aria-expanded={drawerOpen}
          aria-controls="nav-content"
          ref={burger}
          onClick={() => {
            showMenu(null);
            setDrawerOpen(!drawerOpen);
          }}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div
          id="nav-content"
          className={`${s.navContent} ${drawerOpen ? s.navContentOpen : ""}`}
          ref={drawer}
          onBlur={(event) => {
            const next = event.relatedTarget as Node | null;
            if (
              drawerOpen &&
              next &&
              next !== burger.current &&
              !drawer.current?.contains(next)
            ) {
              closeAll();
            }
          }}
        >
          <ul className={s.list}>
            <li className={s.listItem}>
              <HomeLink className={s.listLink} onChoose={closeAll}>
                <span className={s.listLinkText}>Home</span>
              </HomeLink>
            </li>
            {menus.map((menu) => {
              const open = openMenu === menu.id;

              return (
                <li
                  key={menu.id}
                  className={`${s.listItem} ${open ? s.listItemOpen : ""}`}
                  onPointerLeave={(event) => {
                    if (
                      event.pointerType === "mouse" &&
                      isWide() &&
                      !pinned.current
                    ) {
                      showMenu(null);
                    }
                  }}
                  onBlur={(event) => {
                    if (
                      open &&
                      event.relatedTarget &&
                      isWide() &&
                      !event.currentTarget.contains(event.relatedTarget)
                    ) {
                      showMenu(null);
                    }
                  }}
                >
                  <button
                    type="button"
                    id={`${menu.id}-trigger`}
                    className={`${s.listLink} ${s.listLinkDropdown}`}
                    aria-expanded={open}
                    aria-controls={`${menu.id}-menu`}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse" && isWide() && !open) {
                      showMenu(menu.id);
                    }
                  }}
                    onClick={() =>
                      open && pinned.current
                        ? showMenu(null)
                        : showMenu(menu.id, true)
                    }
                  >
                    <span className={s.listLinkText}>{menu.label}</span>
                    <IconChevronDown
                      className={s.listLinkIcon}
                      aria-hidden="true"
                    />
                  </button>
                  <div className={s.dropdown} id={`${menu.id}-menu`}>
                    <div className={s.dropdownInner}>
                      {menu.columns.map((column, index) => {
                        const labelId = `${menu.id}-column-${index}`;

                        return (
                          <div className={s.dropdownArea} key={column.label}>
                            <div className={s.dropdownGroup}>
                              <p className={s.dropdownLabel} id={labelId}>
                                {column.label}
                              </p>
                              <ul
                                className={s.dropdownList}
                                aria-labelledby={labelId}
                              >
                                {column.options.map((option) => (
                                  <li key={option.id}>
                                    <FilterLink
                                      className={s.dropdownLink}
                                      filters={{
                                        [column.filter]: [option.name],
                                      }}
                                      onChoose={closeAll}
                                    >
                                      {option.label}
                                      <span className={s.dropdownCount}>
                                        {option.count}
                                        <span className="visually-hidden">
                                          {option.count === 1
                                            ? " offer"
                                            : " offers"}
                                        </span>
                                      </span>
                                    </FilterLink>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </li>
              );
            })}
            <li className={s.listItem}>
              <FilterLink
                className={s.listLink}
                filters={{ workModes: ["remote"] }}
                onChoose={closeAll}
              >
                <span className={s.listLinkText}>Remote</span>
              </FilterLink>
            </li>
          </ul>
          <div className={s.navButtons}>
            <Button
              component={FilterLink}
              variant="outline"
              color="#ffffff"
              filters={{ saved: true }}
              onChoose={closeAll}
            >
              {savedIds.length > 0 ? `Saved (${savedIds.length})` : "Saved"}
            </Button>
            <Button component={FilterLink} filters={{}} onChoose={closeAll}>
              All offers
            </Button>
          </div>
          <div className={s.support}>
            <NavSupport />
            <NavSupportMenu />
          </div>
        </div>
      </nav>
    </header>
  );
}
