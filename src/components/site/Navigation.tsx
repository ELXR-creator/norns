"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { NornsMark } from "@/components/brand/NornsMark";
import { bookingUrl, index, site } from "@/content/site";
import styles from "./Navigation.module.css";

const sections = index.filter((item) => item.href !== "/contact/");

/**
 * Norns            Work  What we do  Research  About   [Contact]
 *
 * On wide screens every destination is in the bar. On phones they move into
 * a sheet behind the Menu button. The bar always has its own ground, so the
 * page never runs underneath the mark.
 */
export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus({ preventScroll: true });
  }, []);

  // Close whenever the route changes.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing to navigation
    setOpen(false);
  }, [pathname]);

  // A hairline under the bar once the page has moved.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The sheet is for phones; if the window grows past them, put it away.
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 960px)");
    const onChange = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, [open]);

  // While open: lock scroll, make the page behind inert, handle Escape.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const behind = [
      document.querySelector(".skip-link"),
      document.getElementById("main"),
      document.querySelector("body > footer"),
    ].filter((el): el is HTMLElement => el instanceof HTMLElement);

    root.dataset.menuOpen = "";
    behind.forEach((el) => (el.inert = true));
    const focusTimer = window.setTimeout(() => firstLinkRef.current?.focus({ preventScroll: true }), 60);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      delete root.dataset.menuOpen;
      behind.forEach((el) => (el.inert = false));
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  /**
   * In-page destinations: close first, then travel, so the scroll lock is
   * released before the page moves. Focus follows the reader.
   */
  const onNavigate = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const [path, hash] = href.split("#");
    const samePage = hash && (path === "" || path === "/") && pathname === "/";
    if (!samePage) {
      setOpen(false);
      return;
    }
    event.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      const target = document.getElementById(hash);
      if (!target) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      target.focus({ preventScroll: true });
      history.replaceState(null, "", `#${hash}`);
    });
  };

  return (
    <>
      <header className={styles.bar} data-scrolled={scrolled || open || undefined}>
        <div className={`container ${styles.inner}`}>
          <Link href="/" className={styles.brand} aria-label={`${site.name}, home`} prefetch={false}>
            <NornsMark className={styles.mark} />
            <span className={styles.name} aria-hidden="true">
              {site.name}
            </span>
          </Link>

          <nav aria-label="Main" className={styles.links}>
            <ul className={styles.list}>
              {sections.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className={styles.link}
                    onClick={(event) => onNavigate(event, item.href)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact/"
              prefetch={false}
              className={`button ${styles.cta}`}
              aria-current={pathname === "/contact/" ? "page" : undefined}
            >
              Contact
            </Link>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => (open ? close() : setOpen(true))}
          >
            <span className={styles.toggleLabel}>{open ? "Close" : "Menu"}</span>
            <span className={styles.glyph} data-open={open || undefined} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div id="menu" className={styles.sheet} data-open={open || undefined} inert={!open}>
        <div className={`container ${styles.sheetInner}`}>
          <nav aria-label="Menu">
            <ul className={styles.sheetList}>
              {index.map((item, i) => (
                <li key={item.href} style={{ "--i": i } as React.CSSProperties}>
                  <Link
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    prefetch={false}
                    className={styles.sheetLink}
                    onClick={(event) => onNavigate(event, item.href)}
                  >
                    {item.label}
                    <span className="arrow arrow--right" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.sheetFoot}>
            <p className="eyebrow">Write to us</p>
            <a className={`link ${styles.sheetEmail}`} href={`mailto:${site.contactEmail}`}>
              {site.contactEmail}
            </a>
            {bookingUrl ? (
              <a className="button button--quiet" href={bookingUrl} target="_blank" rel="noopener">
                Book a call <span className="arrow arrow--out" aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}
