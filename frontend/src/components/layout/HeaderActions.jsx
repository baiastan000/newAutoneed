import React from "react";
import { Icon } from "../ui/Icon.jsx";

export function HeaderActions({ lang, theme, user, wishlistCount, cartCount, onSwitchLang, onToggleTheme, onUserClick, onWishlist, onCart, t }) {
  return (
    <div className="header-actions">
      <button className="round-button" onClick={onSwitchLang}>{lang.toUpperCase()}</button>
      <button className="round-button" onClick={onToggleTheme}>
        <Icon name={theme === "light" ? "moon" : "sun"} size={19} />
      </button>
      <button className="round-button" onClick={onUserClick}>
        <Icon name="user" size={20} />
        {user?.name && <span>{user.name}</span>}
      </button>
      <button className="round-button" onClick={onWishlist}>
        <Icon name="heart" size={21} />
        {wishlistCount > 0 && <b className="count-badge">{wishlistCount}</b>}
      </button>
      <button className="cart-button" onClick={onCart}>
        <Icon name="cart" size={19} />
        <span>{t("cart")}</span>
        <b className="count-badge">{cartCount}</b>
      </button>
    </div>
  );
}
