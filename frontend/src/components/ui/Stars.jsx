import React from "react";
import { Icon } from "./Icon.jsx";

export function Stars({ value, onChange }) {
  return (
    <div className="review-stars">
      {[1, 2, 3, 4, 5].map(s => (
        <button key={s} type="button"
          className={s <= value ? "selected" : ""}
          onClick={() => onChange(s)}
          aria-label={`${s} stars`}>
          <Icon name="star" size={18} />
        </button>
      ))}
    </div>
  );
}
