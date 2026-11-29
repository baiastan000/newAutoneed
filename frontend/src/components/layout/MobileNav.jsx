import React from "react";

export function MobileNav({ open, onClose, t }) {
  return (
    <nav className={`main-nav ${open ? "open" : ""}`}>
      <a href="#top" onClick={onClose}>{t("navHome")}</a>
      <a href="#catalog" onClick={onClose}>{t("navCatalog")}</a>
      <a href="#benefits" onClick={onClose}>{t("navAbout")}</a>
      <a href="#footer" onClick={onClose}>{t("navContacts")}</a>
    </nav>
  );
}
