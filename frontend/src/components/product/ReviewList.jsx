import React from "react";

export function ReviewList({ reviews, t }) {
  if (!reviews.length) {
    return <p className="muted">{t("noReviews")}</p>;
  }
  return (
    <>
      {reviews.map((r, i) => (
        <div className="review-row" key={i}>
          <strong>{r.name}</strong>
          <span className="stars">{"★".repeat(r.rating)}</span>
          <p>{r.text}</p>
        </div>
      ))}
    </>
  );
}
