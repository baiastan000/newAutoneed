import React from "react";
import { Brand } from "./Brand.jsx";
import { MobileNav } from "./MobileNav.jsx";
import { SearchBox } from "./SearchBox.jsx";
import { HeaderActions } from "./HeaderActions.jsx";

export function Header({ lang, theme, user, wishlistCount, cartCount, query, mobileMenu, t,
  onSwitchLang, onToggleTheme, onUserClick, onWishlist, onCart, onSearch, onToggleMobileMenu }) {
  return (
    <header className="site-header">
      <Brand href="#" />
      <button className="menu-toggle" onClick={onToggleMobileMenu}>☰</button>
      <MobileNav open={mobileMenu} onClose={() => onToggleMobileMenu(false)} t={t} />
      <SearchBox value={query} onChange={onSearch} placeholder={t("search")} />
      <HeaderActions
        lang={lang} theme={theme} user={user}
        wishlistCount={wishlistCount} cartCount={cartCount}
        onSwitchLang={onSwitchLang} onToggleTheme={onToggleTheme}
        onUserClick={onUserClick} onWishlist={onWishlist} onCart={onCart}
        t={t}
      />
    </header>
  );
}
