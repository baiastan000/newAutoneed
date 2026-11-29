import React from "react";

export function Hero({ t }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">{t("eyebrow")}</span>
        <h1 dangerouslySetInnerHTML={{ __html: t("title") }} />
        <p>{t("subtitle")}</p>
        <a className="gold-button" href="#catalog">{t("shopNow")} <span>→</span></a>
      </div>
      <div className="hero-photo" aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />
    </section>
  );
}
