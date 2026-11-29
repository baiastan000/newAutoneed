import React from "react";

export function CartRow({ item, product, money, t, onChangeQty, onRemove }) {
  if (!product) return null;
  return (
    <div className="cart-row">
      <img src={product.image} alt="" />
      <div className="cart-product">
        <strong>{product.name}</strong>
        <small>{money(product.price)}</small>
        <div className="quantity">
          <button onClick={() => onChangeQty(item.id, -1)}>−</button>
          <span>{item.qty}</span>
          <button onClick={() => onChangeQty(item.id, 1)}>+</button>
        </div>
      </div>
      <div>
        <strong>{money(product.price * item.qty)}</strong>
        <button className="remove-button" onClick={() => onRemove(item.id)}>{t("remove")}</button>
      </div>
    </div>
  );
}
