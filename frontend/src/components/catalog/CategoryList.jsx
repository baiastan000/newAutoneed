import React from "react";

export function CategoryList({ categories, active, categoryName, onSelect }) {
  return (
    <div className="category-list">
      {categories.map(id => (
        <button key={id} onClick={() => onSelect(id)} className={active === id ? "active" : ""}>
          {categoryName(id)}
        </button>
      ))}
    </div>
  );
}
