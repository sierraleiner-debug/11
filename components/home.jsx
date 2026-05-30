"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/lib/I18nProvider";
import { COPY } from "@/lib/copy";

function getCopy(lang) { return COPY[lang] || COPY.en; }


export function Hero() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-text reveal in">
          <span className="eyebrow">{copy.heroBadge}</span>
          <h1 style={{ marginTop: 18 }}>
            {copy.heroTitle[0]}<br/>
            {copy.heroTitle[1]}<br/>
            <span className="accent">{copy.heroTitle[2]}</span>
          </h1>
          <p className="lede">{copy.heroLede}</p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#quote">{copy.quote} <Icon.ArrowRight className="arrow" width="14" height="14" /></a>
            <a className="btn btn-ghost" href={"tel:" + copy.phoneRaw}><Icon.Phone width="14" height="14"/> {copy.phoneCta || copy.phone}</a>
          </div>
          <div className="hero-features">
            <div className="hero-feature"><Icon.Bolt /><span>{copy.heroFeatures[0]}</span></div>
            <div className="hero-feature"><Icon.Headset /><span>{copy.heroFeatures[1]}</span></div>
            <div className="hero-feature"><Icon.Coins /><span>{copy.heroFeatures[2]}</span></div>
          </div>
        </div>
        <div className="hero-visual reveal in">
          <div className="hero-photo">
            <img src="/assets/hero-truck.png" alt="Class 8 truck on the open road at sunrise" />
            {copy.heroStateChips.length > 0 && (
              <div className="state-chips">
                {copy.heroStateChips.map((c, i) => <span className="state-chip" key={i}>{c}</span>)}
              </div>
            )}
            <div className="floating-card">
              <span className="pill"><Icon.Headset width="18" height="18"/></span>
              <div>
                <div className="ttl">{copy.heroFloatTitle}</div>
                <div className="val">{copy.heroFloatVal}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Coverage() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section id="services">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{copy.coverage.eyebrow}</span>
          <h2 style={{ marginTop: 14 }}>{copy.coverage.title}</h2>
          <p>{copy.coverage.lede}</p>
        </div>
        <div className="coverage-grid">
          {copy.coverage.items.map((it, i) => {
            const I = Icon[it.icon];
            return (
              <div className="card card-hover coverage-card" key={i}>
                <div className="ico-tile"><I width="22" height="22" /></div>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
                <span className="learn">Learn more <Icon.ArrowRight /></span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Compliance() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section id="compliance" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="compliance">
          <div>
            <span className="eyebrow">{copy.compliance.eyebrow}</span>
            <h2 style={{ marginTop: 14 }}>{copy.compliance.title}</h2>
            <p className="lede">{copy.compliance.lede}</p>
            <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-on-dark" href="#quote">Get started <Icon.ArrowRight className="arrow" width="14" height="14" /></a>
            </div>
          </div>
          <div className="compliance-list">
            {copy.compliance.items.map((it, i) => {
              const I = Icon[it.ico];
              return (
                <a className="compliance-item" key={i} href="#">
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

export function Process() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section id="process">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{copy.process.eyebrow}</span>
          <h2 style={{ marginTop: 14 }}>{copy.process.title}</h2>
          <p>{copy.process.lede}</p>
        </div>
        <div className="process-grid">
          {copy.process.steps.map((s, i) => (
            <div className="process-step" key={i}>
              <div className="num"><span>STEP {s.num}</span><span className="dot"/></div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuoteCTA() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  /* The GoHighLevel embedded form owns submission, contact creation,
     workflow + pipeline automation triggers, success feedback, and the
     automatic reset. We only load GHL's resize script once so the iframe
     auto-fits its content height (and re-fits on viewport resize). */
  useEffect(() => {
    const SRC = "https://link.msgsndr.com/js/form_embed.js";
    if (document.querySelector('script[src="' + SRC + '"]')) return;
    const s = document.createElement("script");
    s.src = SRC;
    s.async = true;
    document.body.appendChild(s);
  }, []);

  return (
    <section id="quote">
      <div className="container">
        <div className="quote-cta">
          <div>
            <span className="eyebrow">{copy.cta.eyebrow}</span>
            <h2 style={{ marginTop: 14 }}>{copy.cta.title}</h2>
            <p className="lede">{copy.cta.lede}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 28 }}>
              {copy.cta.benefits.map((t, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--accent-soft)", color: "var(--accent-ink)", display: "grid", placeItems: "center" }}>
                    <Icon.Check width="14" height="14" />
                  </span>
                  <span style={{ fontWeight: 500, color: "var(--navy)" }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="quote-form is-embed">
            <iframe
              src="https://api.leadconnectorhq.com/widget/form/fmPpqmmDWwW8PMZ3k7G3"
              style={{ width: "100%", height: 600, border: "none", borderRadius: 10, display: "block", background: "#fff" }}
              id="inline-fmPpqmmDWwW8PMZ3k7G3"
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="Fleetro Get Quote"
              data-height="419"
              data-layout-iframe-id="inline-fmPpqmmDWwW8PMZ3k7G3"
              data-form-id="fmPpqmmDWwW8PMZ3k7G3"
              title="Fleetro Get Quote"
              scrolling="no"
            />
            <p className="tinytext">{copy.cta.form.finePrint}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
