import React from "react";
import { ProductCard } from "../product/ProductCard.jsx";

export function ProductGrid({ products, lang, t, money, wishlist, cart, onWish, onAdd, onReserve, onOpen }) {
  if (!products.length) {
    return (
      <div className="empty-results">
        <h3>{t("noResults")}</h3>
        <p>{t("noResultsText")}</p>
      </div>
    );
  }
  return (
    <div className="product-grid">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} lang={lang} t={t} money={money}
          wished={wishlist.includes(p.id)} inCart={cart.some(item => item.id === p.id)}
          onWish={onWish} onAdd={onAdd}
          onReserve={onReserve} onOpen={onOpen} index={i} />
      ))}
    </div>
  );
}
