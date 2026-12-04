import React from "react";
import { Icon } from "../ui/Icon.jsx";

export function ProductCard({ product, lang, t, money, wished, inCart, onWish, onAdd, onReserve, onOpen, index }) {
  const name = product.name?.[lang] || product.name?.ru || product.name;
  const reviews = product.reviews || [];
  const score = reviews.length
    ? reviews.reduce((s, r) => s + Number(r.rating), 0) / reviews.length
    : Number(product.rating || 0);
  const count = (product.baseReviews || 0) + reviews.length;
  return (
    <article className="product-card" onClick={() => onOpen(product.id)}>
      <div className="product-image-wrap">
        <img className="product-image" src={product.image} alt={name} loading="lazy"
          onError={e => { e.currentTarget.src = "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85"; }} />
        {index < 3 && <span className="product-tag">{index === 0 ? "−15%" : index === 1 ? "−20%" : "TOP"}</span>}
        <button className={`product-heart ${wished ? "active" : ""}`}
          onClick={e => { e.stopPropagation(); onWish(product.id); }}>
          <Icon name="heart" size={18} />
        </button>
      </div>
      <div className="product-info">
        <h3 className="product-title">{name}</h3>
        <div className="product-rating">
          <span className="stars"><Icon name="star" size={12} /></span>
          <strong>{score.toFixed(1)}</strong>
          <span className="rating-count">({count})</span>
        </div>
        <div className="product-meta">
          <span className="product-price">{money(product.price)}</span>
          <span className={`stock ${product.inStock === false ? "out" : ""}`}>
            {product.inStock === false ? t("outStock") : t("inStock")}
          </span>
        </div>
        <div className="product-actions">
          <button className={`add-cart ${inCart ? "in-cart" : ""}`} disabled={product.inStock === false}
            onClick={e => { e.stopPropagation(); onAdd(product.id); }}>
            <Icon name="cart" size={16} /><span>{inCart ? t("inCart") : t("addCart")}</span>
          </button>
          <button className="reserve-btn"
            onClick={e => { e.stopPropagation(); onReserve(product.id); }}>
            {t("reserve")}
          </button>
        </div>
      </div>
    </article>
  );
}
