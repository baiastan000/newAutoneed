import React from "react";

export function SortControl({ value, onChange, t }) {
  return (
    <label className="sort-control">
      <span>{t("sort")}:</span>
      <select value={value} onChange={e => onChange(e.target.value)}>
        <option value="popular">{t("popular")}</option>
        <option value="low">{t("lowPrice")}</option>
        <option value="high">{t("highPrice")}</option>
        <option value="rating">{t("rating")}</option>
      </select>
    </label>
  );
}
