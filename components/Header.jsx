"use client";
import React, { useState, useEffect } from "react";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/lib/I18nProvider";
import { COPY } from "@/lib/copy";

function getCopy(lang) { return COPY[lang] || COPY.en; }

/* Header — App Router variant.

   IMPORTANT: the mobile menu panel is rendered as a SIBLING of <header>,
   not a child. The header has `backdrop-filter` applied, which creates a
   new fixed-positioning context — putting `position: fixed` elements
   inside it would scope them to the header, not the viewport, breaking
   the full-screen overlay. */
export function Header({ currentPage = "home" }) {
  const { lang, setLang } = useLanguage();
  const copy = getCopy(lang);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll + Escape to close while the mobile menu is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const slugs = ["/", "/services", "/payments", "/contact", "/about"];
  const pageIdx = { home: 0, services: 1, payments: 2, contact: 3, about: 4 };
  const activeIdx = pageIdx[currentPage] ?? 0;
  const closeMenu = () => setMenuOpen(false);
  const toggleMenu = () => setMenuOpen((v) => !v);
  const quoteHref = currentPage === "home" ? "#quote" : "/#quote";

  return (
    <>
      <header className={"site-header " + (scrolled ? "scrolled" : "")}>
        <div className="container nav">
          <div className="nav-left">
            <a className="brand" href="/" aria-label="Fleetro">
              <img className="brand-logo" src="/assets/fleetro-logo.png" alt="Fleetro" />
            </a>
            <nav className="nav-links">
              {copy.nav.map((n, i) => (
                <a key={n} className={"nav-link " + (i === activeIdx ? "active" : "")} href={slugs[i]}>{n.toUpperCase()}</a>
              ))}
            </nav>
          </div>
          <div className="nav-right">
            <div className="lang-toggle" role="tablist" aria-label="Language">
              <button type="button" className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
              <button type="button" className={lang === "es" ? "active" : ""} onClick={() => setLang("es")}>ES</button>
            </div>
            <a className="btn btn-primary" href={quoteHref}>
              {copy.quote}
              <Icon.ArrowRight className="arrow" width="14" height="14" />
            </a>
            <button
              type="button"
              className="menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={toggleMenu}
            >
              {menuOpen ? (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 4l12 12M16 4L4 16" />
                </svg>
              ) : (
                <Icon.Menu width="20" height="20" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu — rendered as a sibling of <header> so the backdrop-filter
          on the header doesn't break position: fixed full-screen behavior. */}
      <div
        id="mobile-menu"
        className={"mobile-menu " + (menuOpen ? "is-open" : "")}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
      >
        <nav className="mobile-menu-links">
          {copy.nav.map((n, i) => (
            <a
              key={n}
              className={"mobile-menu-link " + (i === activeIdx ? "active" : "")}
              href={slugs[i]}
              onClick={closeMenu}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-ctas">
          <a className="btn btn-primary" href={quoteHref} onClick={closeMenu}>
            {copy.quote}
            <Icon.ArrowRight className="arrow" width="14" height="14" />
          </a>
          <a className="btn btn-ghost" href={"tel:" + copy.phoneRaw} onClick={closeMenu}>
            <Icon.Phone width="14" height="14" /> {copy.phoneCta || copy.phone}
          </a>
          <a className="btn btn-ghost" href="mailto:quotes@fleetroins.com" onClick={closeMenu}>
            <Icon.Mail width="14" height="14" /> Email the team
          </a>
        </div>
        <div className="mobile-menu-lang">
          <div className="lang-toggle" role="tablist" aria-label="Language">
            <button type="button" className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
            <button type="button" className={lang === "es" ? "active" : ""} onClick={() => setLang("es")}>ES</button>
          </div>
        </div>
      </div>
    </>
  );
}
