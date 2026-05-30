"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/lib/I18nProvider";
import { COPY } from "@/lib/copy";

function getCopy(lang) { return COPY[lang] || COPY.en; }


export function ServicesHero() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  React.useEffect(() => {
    const el = document.querySelector(".services-hero-banner .banner-image");
    if (!el) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf;
    const update = () => {
      const max = el.offsetHeight || 600;
      const y = Math.min(max * 0.6, Math.max(0, window.scrollY));
      el.style.setProperty("--parallax", (y * 0.18).toFixed(1) + "px");
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="contact-hero-banner services-hero-banner">
      <div className="banner-image" aria-hidden="true">
        <div className="banner-zoom">
          <img src="/assets/services-hero.png" alt="" />
        </div>
      </div>
      <div className="banner-overlay" aria-hidden="true"></div>
      <div className="banner-light" aria-hidden="true"></div>
      <div className="container banner-content fade-up in">
        <span className="eyebrow">{copy.servicesPage.heroBadge}</span>
        <h1>
          {copy.servicesPage.heroTitle[0]}<br/>
          <span className="accent">{copy.servicesPage.heroTitle[1]}</span><br/>
          {copy.servicesPage.heroTitle[2]}
        </h1>
        {copy.servicesPage.heroLede && (
          <p className="banner-lede">{copy.servicesPage.heroLede}</p>
        )}
      </div>
    </section>
  );
}

export function ServicesPillars() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section className="services-pillars">
      <div className="container">
        <div className="section-head services-section-head">
          <span className="eyebrow">{copy.servicesPage.pillarsEyebrow}</span>
          {copy.servicesPage.pillarsTitle && <h2>{copy.servicesPage.pillarsTitle}</h2>}
          {copy.servicesPage.pillarsBody && <p>{copy.servicesPage.pillarsBody}</p>}
        </div>
        <div className="pillars-grid">
          {copy.servicesPage.pillars.map((p, i) => {
            const I = Icon[p.ico];
            return (
              <div className="pillar-card" key={i}>
                <span className="ic"><I width="18" height="18" /></span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServicesInsurance() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-head services-section-head">
          <span className="eyebrow">{copy.servicesPage.insuranceEyebrow}</span>
          <h2>{copy.servicesPage.insuranceTitle}</h2>
          {copy.servicesPage.insuranceLede && <p>{copy.servicesPage.insuranceLede}</p>}
        </div>
        <div className="coverage-grid">
          {copy.coverage.items.map((it, i) => {
            const I = Icon[it.icon];
            return (
              <div className="card card-hover coverage-card" key={i}>
                <div className="ico-tile"><I width="22" height="22" /></div>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServicesCompliance() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="compliance">
          <div>
            <span className="eyebrow">{copy.servicesPage.complianceEyebrow}</span>
            <h2 style={{ marginTop: 14 }}>{copy.servicesPage.complianceTitle}</h2>
            {copy.servicesPage.complianceLede && <p className="lede">{copy.servicesPage.complianceLede}</p>}
            <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-on-dark" href="/contact">
                {copy.servicesPage.complianceCta || "Contact Fleetro"}
                <Icon.ArrowRight className="arrow" width="14" height="14" />
              </a>
            </div>
          </div>
          <div className="compliance-list">
            {copy.servicesPage.complianceItems.map((it, i) => {
              const I = Icon[it.ico];
              return (
                <a className="compliance-item" key={i} href="/contact">
                  <span className="ico"><I width="18" height="18" /></span>
                  <span>
                    <div className="title">{it.title}</div>
                    <div className="desc">{it.desc}</div>
                  </span>
                  <span className="chev"><Icon.Chevron width="18" height="18" /></span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesCoi() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  const [open, setOpen] = useState(false);

  /* The COI request is now an official GoHighLevel embedded form. GHL owns
     submission, validation, document automation and success feedback. We load
     GHL's resize script once so the iframe auto-fits its content height. */
  useEffect(() => {
    const SRC = "https://link.msgsndr.com/js/form_embed.js";
    if (document.querySelector('script[src="' + SRC + '"]')) return;
    const s = document.createElement("script");
    s.src = SRC;
    s.async = true;
    document.body.appendChild(s);
  }, []);

  // Lock background scroll while the modal is open
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const closeModal = () => setOpen(false);

  return (
    <section className="services-coi" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="coi-card">
          <div className="coi-card-text">
            <h2>{copy.servicesPage.coiTitle}</h2>
            <p>{copy.servicesPage.coiBody}</p>
          </div>
          <div className="coi-card-action">
            <button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>
              <Icon.Doc width="14" height="14" />
              {copy.servicesPage.coiButton}
              <Icon.ArrowRight className="arrow" width="14" height="14" />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="coi-modal-root" role="dialog" aria-modal="true" aria-labelledby="coi-modal-title">
          <div className="coi-backdrop" onClick={closeModal} aria-hidden="true" />
          <div className="coi-modal">
            <header className="coi-modal-head">
              <div>
                <span className="eyebrow">{copy.servicesPage.coiEyebrow}</span>
                <h3 id="coi-modal-title">{copy.servicesPage.coiModalTitle}</h3>
                <p>{copy.servicesPage.coiModalSub}</p>
              </div>
              <button type="button" className="coi-close" onClick={closeModal} aria-label="Close">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M3 3l10 10M13 3L3 13" />
                </svg>
              </button>
            </header>

            <div className="coi-embed">
              <iframe
                src="https://api.leadconnectorhq.com/widget/form/O6SlT0DfEwDkhjMipuQC"
                style={{ width: "100%", height: 767, border: "none", borderRadius: 8, display: "block", background: "#fff" }}
                id="inline-O6SlT0DfEwDkhjMipuQC"
                data-layout="{'id':'INLINE'}"
                data-trigger-type="alwaysShow"
                data-trigger-value=""
                data-activation-type="alwaysActivated"
                data-activation-value=""
                data-deactivation-type="neverDeactivate"
                data-deactivation-value=""
                data-form-name="Fleetro COI"
                data-height="767"
                data-layout-iframe-id="inline-O6SlT0DfEwDkhjMipuQC"
                data-form-id="O6SlT0DfEwDkhjMipuQC"
                title="Fleetro COI"
                scrolling="no"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function ServicesCtaBanner() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="about-cta">
          <div>
            <h3>{copy.servicesPage.ctaTitle}</h3>
            <p>{copy.servicesPage.ctaBody}</p>
          </div>
          <div className="actions">
            <a className="btn btn-accent" href="/contact">
              Contact Fleetro <Icon.ArrowRight className="arrow" width="14" height="14" />
            </a>
            <a className="btn btn-ghost" href={"tel:" + copy.phoneRaw}>
              <Icon.Phone width="14" height="14"/> {copy.phoneCta || copy.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
