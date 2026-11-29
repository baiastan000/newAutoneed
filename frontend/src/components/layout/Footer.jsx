import React from "react";
import { Brand } from "./Brand.jsx";

export function Footer({ t }) {
  return (
    <footer id="footer">
      <Brand href="#top" />
      <p>{t("footer")}</p>
      <span>© 2026 Auto Need</span>
    </footer>
  );
}
