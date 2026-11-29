import React from "react";
import { DrawerPanel } from "../panels/DrawerPanel.jsx";

export function WishlistDrawer({ t, wishlist, productById, loc, money, onToggleWish, onClose }) {
  return (
    <DrawerPanel title={t("wishlist")} onClose={onClose}>
      {wishlist.length ? (
        wishlist.map(id => {
          const p = productById(id);
          if (!p) return null;
          return (
            <div className="wish-row" key={id}>
              <img src={p.image} alt="" />
              <div>
                <strong>{loc(p.name)}</strong>
                <small>{money(p.price)}</small>
              </div>
              <button onClick={() => onToggleWish(id)}>×</button>
            </div>
          );
        })
      ) : (
        <div className="empty-panel">{t("emptyWishlist")}</div>
      )}
    </DrawerPanel>
  );
}
