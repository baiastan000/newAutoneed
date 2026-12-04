import React from "react";
import { CatalogControls } from "./CatalogControls.jsx";
import { ProductGrid } from "./ProductGrid.jsx";

export function CatalogSection({ t, categories, activeCategory, categoryName, sort, onCategory, onSort,
  products, lang, money, wishlist, cart, onWish, onAdd, onReserve, onOpen }) {
  return (
    <section className="catalog-section" id="catalog">
      <div className="catalog-heading">
        <h2>{t("topProducts")}</h2>
        <a href="#catalog">{t("seeAll")} →</a>
      </div>
      <CatalogControls
        categories={categories} activeCategory={activeCategory}
        categoryName={categoryName} sort={sort}
        onCategory={onCategory} onSort={onSort} t={t}
      />
      <ProductGrid
        products={products} lang={lang} t={t} money={money}
        wishlist={wishlist} cart={cart} onWish={onWish} onAdd={onAdd}
        onReserve={onReserve} onOpen={onOpen}
      />
    </section>
  );
}
