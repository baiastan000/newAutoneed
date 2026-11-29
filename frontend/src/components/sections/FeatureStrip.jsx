import React from "react";
import { Icon } from "../ui/Icon.jsx";

export function FeatureStrip({ t }) {
  const features = [
    { icon: "gem", text: t("benefits")[0] },
    { icon: "cycle", text: t("benefits")[1] },
    { icon: "headset", text: t("benefits")[2] },
    { icon: "shield", text: t("benefits")[3] },
    { icon: "truck", text: t("benefits")[4] },
  ];
  return (
    <section className="feature-strip" id="benefits">
      {features.map(f => (
        <div className="feature-item" key={f.icon}>
          <span className="feature-icon"><Icon name={f.icon} size={31} /></span>
          <strong>{f.text}</strong>
        </div>
      ))}
    </section>
  );
}
