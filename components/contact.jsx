"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Icon } from "@/components/Icons";
import { useLanguage } from "@/lib/I18nProvider";
import { COPY } from "@/lib/copy";

function getCopy(lang) { return COPY[lang] || COPY.en; }


const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY","DC",
];

export function ContactHero() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section className="contact-hero">
      <div className="container contact-hero-grid">
        <div className="fade-up in">
          <span className="eyebrow">{copy.contactPage.heroBadge}</span>
          <h1 style={{ marginTop: 18 }}>
            {copy.contactPage.heroTitle[0]}<br/>
            <span className="accent">{copy.contactPage.heroTitle[1]}</span><br/>
            {copy.contactPage.heroTitle[2]}
          </h1>
          {copy.contactPage.heroLede && (
            <p className="lede">{copy.contactPage.heroLede}</p>
          )}
          <div className="hero-ctas" style={{ marginTop: copy.contactPage.heroLede ? 32 : 28 }}>
            <a className="btn btn-primary" href={"tel:" + copy.phoneRaw}>
              <Icon.Phone width="14" height="14"/> {copy.phoneCta || copy.phone}
            </a>
            <a className="btn btn-ghost" href="#message">
              <Icon.Mail width="14" height="14" /> {copy.contactPage.emailCta}
            </a>
          </div>
        </div>
        <div className="fade-up in">
          <div className="contact-hero-photo-card">
            <img src="/assets/contact-hero.png" alt="Connect with the Fleetro team" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactFormPanel() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  /* The contact form is now an official GoHighLevel embedded form. GHL owns
     submission, validation, contact creation, automation/pipeline triggers and
     success feedback. We only load GHL's resize script once so the iframe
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
    <section id="message" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="contact-form-panel">
          <div className="contact-form-side">
            <span className="eyebrow">{copy.contactPage.formCol.eyebrow}</span>
            <h2 style={{ marginTop: 14, fontSize: "clamp(24px, 2.4vw, 30px)" }}>{copy.contactPage.formCol.title}</h2>
            <p style={{ fontSize: 14.5, color: "var(--ink-2)", marginTop: 8 }}>{copy.contactPage.formCol.sub}</p>

            <div className="cf-embed is-embed">
              <iframe
                src="https://api.leadconnectorhq.com/widget/form/zJXl6YT2NWvdEH8SDdJU"
                style={{ width: "100%", height: 702, border: "none", borderRadius: 10, display: "block", background: "#fff" }}
                id="inline-zJXl6YT2NWvdEH8SDdJU"
                data-layout="{'id':'INLINE'}"
                data-trigger-type="alwaysShow"
                data-trigger-value=""
                data-activation-type="alwaysActivated"
                data-activation-value=""
                data-deactivation-type="neverDeactivate"
                data-deactivation-value=""
                data-form-name="Fleetro Contact Form"
                data-height="702"
                data-layout-iframe-id="inline-zJXl6YT2NWvdEH8SDdJU"
                data-form-id="zJXl6YT2NWvdEH8SDdJU"
                title="Fleetro Contact Form"
                scrolling="no"
              />
              <div className="safety-line">
                <Icon.Shield width="13" height="13" />
                Your information is safe with us.
              </div>
            </div>
          </div>

          <div className="contact-info-side">
            <span className="eyebrow">{copy.contactPage.infoCol.eyebrow}</span>
            {copy.contactPage.infoCol.cards.map((c, i) => {
              const I = Icon[c.ico];
              const isPhone = c.ico === "Phone";
              const isMail = c.ico === "Mail";
              const valEl = isPhone
                ? <a href={"tel:" + copy.phoneRaw} className="val">{c.val}</a>
                : isMail
                ? <a href={"mailto:" + c.val} className="val">{c.val}</a>
                : <div className="val">{c.val}</div>;
              return (
                <div className="contact-info-card" key={i}>
                  <div className="ic"><I width="20" height="20" /></div>
                  <div>
                    <div className="lbl">{c.lbl}</div>
                    {valEl}
                  </div>
                </div>
              );
            })}
            {copy.contactPage.infoCol.footnote && (
              <p className="contact-info-footnote">{copy.contactPage.infoCol.footnote}</p>
            )}
            <figure className="contact-team-image">
              <img src="/assets/support-team.png" alt="Fleetro customer support team" loading="lazy" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactFeatures() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="contact-features">
          {copy.contactPage.features.map((f, i) => {
            const I = Icon[f.ico];
            return (
              <div className="contact-feature" key={i}>
                <div className="ico"><I width="20" height="20" /></div>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContactBanner() {
  const { lang } = useLanguage();
  const copy = getCopy(lang);
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="closing-banner">
          <span className="eyebrow">{copy.contactPage.mapEyebrow}</span>
          <h2>{copy.contactPage.mapTitle}</h2>
          <p>{copy.contactPage.mapBody}</p>
        </div>
      </div>
    </section>
  );
}
