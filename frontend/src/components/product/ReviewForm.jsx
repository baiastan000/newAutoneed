import React from "react";
import { Stars } from "../ui/Stars.jsx";

export function ReviewForm({ reviewRating, onRatingChange, onSubmit, t }) {
  return (
    <form onSubmit={onSubmit}>
      <Stars value={reviewRating} onChange={onRatingChange} />
      <div className="review-input-row">
        <input name="review" placeholder={t("reviewPlaceholder")} required maxLength="300" />
        <button className="gold-button">{t("send")}</button>
      </div>
    </form>
  );
}
