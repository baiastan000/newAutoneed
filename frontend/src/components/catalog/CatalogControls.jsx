import React from "react";
import { CategoryList } from "./CategoryList.jsx";
import { SortControl } from "./SortControl.jsx";

export function CatalogControls({ categories, activeCategory, categoryName, sort, onCategory, onSort, t }) {
  return (
    <div className="catalog-controls">
      <CategoryList categories={categories} active={activeCategory} categoryName={categoryName} onSelect={onCategory} />
      <SortControl value={sort} onChange={onSort} t={t} />
    </div>
  );
}
