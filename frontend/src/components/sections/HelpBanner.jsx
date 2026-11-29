import React from "react";

export function HelpBanner({ t }) {
  return (
    <section className="help-banner">
      <div>
        <span className="section-kicker">{t("navNote")}</span>
        <h2>{t("expert")}</h2>
      </div>
      <a className="gold-button" href="tel:+996700555123">+996 700 555 123 ↗</a>
    </section>
  );
}
