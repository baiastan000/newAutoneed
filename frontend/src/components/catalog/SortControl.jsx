import React from "react";
import { GlassSelect } from "../ui/GlassSelect.jsx";

export function SortControl({ value, onChange, t }) {
  return (
    <div className="sort-control">
      <span>{t("sort")}:</span>
      <GlassSelect
        ariaLabel={t("sort")}
        value={value}
        onChange={onChange}
        options={[
          { value: "popular", label: t("popular") },
          { value: "low", label: t("lowPrice") },
          { value: "high", label: t("highPrice") },
          { value: "rating", label: t("rating") },
        ]}
      />
    </div>
  );
}
