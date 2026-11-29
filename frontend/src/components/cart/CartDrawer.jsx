import React from "react";
import { DrawerPanel } from "../panels/DrawerPanel.jsx";
import { CartRow } from "./CartRow.jsx";

export function CartDrawer({ t, cart, productById, loc, money, cartTotal, onChangeQty, onRemove, onCheckout, onClose }) {
  return (
    <DrawerPanel title={t("cartTitle")} onClose={onClose}>
      {cart.length ? (
        <>
          {cart.map(item => {
            const p = productById(item.id);
            if (!p) return null;
            return (
              <CartRow key={item.id} item={item}
                product={{ ...p, name: loc(p.name) }}
                money={money} t={t}
                onChangeQty={onChangeQty} onRemove={onRemove} />
            );
          })}
          <div className="total-line">
            <span>{t("total")}</span>
            <strong>{money(cartTotal)}</strong>
          </div>
          <button className="gold-button full-button" onClick={onCheckout}>{t("checkout")}</button>
        </>
      ) : (
        <div className="empty-panel">{t("emptyCart")}</div>
      )}
    </DrawerPanel>
  );
}
