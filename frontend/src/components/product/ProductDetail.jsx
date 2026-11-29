import React from "react";
import { ReviewList } from "./ReviewList.jsx";
import { ReviewForm } from "./ReviewForm.jsx";

export function ProductDetail({ product, lang, t, money, reviewRating, onRatingChange, onSubmitReview, onAddToCart, onReserve }) {
  const loc = v => typeof v === "object" ? v?.[lang] || v?.ru || "" : v || "";
  const reviews = product.reviews || [];
  const score = reviews.length
    ? reviews.reduce((s, r) => s + Number(r.rating), 0) / reviews.length
    : Number(product.rating || 0);
  return (
    <div className="product-detail">
      <img className="detail-image" src={product.image} alt={loc(product.name)} />
      <div className="detail-copy">
        <h2>{loc(product.name)}</h2>
        <div className="detail-rating">
          <span className="stars">★★★★★</span> {score.toFixed(1)} ({(product.baseReviews || 0) + reviews.length} {t("reviews")})
        </div>
        <strong className="detail-price">{money(product.price)}</strong>
        <p>{loc(product.description)}</p>
        <div className="detail-actions">
          <button className="gold-button" onClick={() => onAddToCart(product.id)}>{t("addCart")}</button>
          <button className="outline-button" onClick={() => onReserve(product.id)}>{t("reserve")}</button>
        </div>
      </div>
      <section className="reviews-section">
        <h3>{t("writeReview")}</h3>
        <ReviewList reviews={reviews} t={t} />
        <ReviewForm reviewRating={reviewRating} onRatingChange={onRatingChange} onSubmit={onSubmitReview} t={t} />
      </section>
    </div>
  );
}
