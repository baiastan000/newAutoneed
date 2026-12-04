import React, { useEffect, useMemo, useState } from "react";
import { categories, categoryKey, initialProducts, read, save, loadAdminProducts } from "./data.js";
import { translations } from "./App.jsx";

import { Header } from "./components/layout/Header.jsx";
import { Footer } from "./components/layout/Footer.jsx";
import { Hero } from "./components/sections/Hero.jsx";
import { FeatureStrip } from "./components/sections/FeatureStrip.jsx";
import { HelpBanner } from "./components/sections/HelpBanner.jsx";
import { CatalogSection } from "./components/catalog/CatalogSection.jsx";
import { PanelsRouter } from "./components/panels/PanelsRouter.jsx";
import { Toast } from "./components/ui/Toast.jsx";

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("autoneed-lang") || "ru");
  const [theme, setTheme] = useState(() => localStorage.getItem("autoneed-theme") || "light");
  const [products, setProducts] = useState(() => [...loadAdminProducts(), ...read("products", initialProducts)]);
  const [cart, setCart] = useState(() => read("cart", []));
  const [wishlist, setWishlist] = useState(() => read("wishlist", []));
  const [users, setUsers] = useState(() => read("users", []));
  const [user, setUser] = useState(() => read("user", null));
  const [orders, setOrders] = useState(() => read("orders", []));
  const [bookings, setBookings] = useState(() => read("bookings", []).filter(b => b.until > Date.now()));
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("popular");
  const [panel, setPanel] = useState("");
  const [activeProduct, setActiveProduct] = useState(null);
  const [authMode, setAuthMode] = useState("signIn");
  const [reviewRating, setReviewRating] = useState(5);
  const [toast, setToast] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const t = key => translations[lang]?.[key] ?? translations.ru[key] ?? key;
  const money = amt => `${new Intl.NumberFormat(lang === "en" ? "en-US" : lang === "kg" ? "ky-KG" : "ru-RU").format(amt)} сом`;
  const categoryName = id => translations[lang].categories[categoryKey[id]] ?? id;
  const loc = v => typeof v === "object" ? v?.[lang] || v?.ru || "" : v || "";

  const filtered = useMemo(() => {
    const r = products.filter(p =>
      (category === "all" || p.category === category) &&
      `${loc(p.name)} ${p.sku}`.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === "low") r.sort((a, b) => a.price - b.price);
    if (sort === "high") r.sort((a, b) => b.price - a.price);
    if (sort === "rating") r.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
    return r;
  }, [products, category, query, sort, lang]);

  useEffect(() => { document.documentElement.lang = lang === "kg" ? "ky" : lang; }, [lang]);
  useEffect(() => { document.body.classList.toggle("dark", theme === "dark"); localStorage.setItem("autoneed-theme", theme); }, [theme]);
  useEffect(() => { localStorage.setItem("autoneed-lang", lang); }, [lang]);
  useEffect(() => { save("products", products); }, [products]);
  useEffect(() => { save("cart", cart); }, [cart]);
  useEffect(() => { save("wishlist", wishlist); }, [wishlist]);
  useEffect(() => { save("users", users); }, [users]);
  useEffect(() => { save("user", user); }, [user]);
  useEffect(() => { save("orders", orders); }, [orders]);
  useEffect(() => { save("bookings", bookings); }, [bookings]);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 2700);
    return () => clearTimeout(id);
  }, [toast]);

  const productById = id => products.find(p => p.id === id);

  const changeCart = (id, delta) => setCart(items => {
    const f = items.find(i => i.id === id);
    if (!f) return delta > 0 ? [...items, { id, qty: 1 }] : items;
    return items.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i).filter(i => i.qty > 0);
  });

  const addToCart = id => { changeCart(id, 1); setToast(t("successCart")); };
  const toggleWish = id => setWishlist(items => items.includes(id) ? items.filter(i => i !== id) : [...items, id]);
  const cartTotal = cart.reduce((s, i) => s + (productById(i.id)?.price || 0) * i.qty, 0);
  const closePanel = () => setPanel("");
  const openProduct = id => { setActiveProduct(id); setPanel("product"); };
  const reserveProduct = id => { setActiveProduct(id); setPanel("booking"); };
  const switchLang = () => setLang(c => c === "ru" ? "kg" : c === "kg" ? "en" : "ru");

  const submitReview = e => {
    e.preventDefault();
    const text = new FormData(e.currentTarget).get("review")?.trim();
    if (!text || !activeProduct) return;
    if (!user) { setPanel("auth"); setAuthMode("signIn"); setToast("Sign in to leave a review."); return; }
    setProducts(items => items.map(p => p.id === activeProduct
      ? { ...p, reviews: [...(p.reviews || []), { name: user?.name || t("login"), rating: reviewRating, text }] }
      : p
    ));
    setReviewRating(5); setToast(t("successReview"));
  };

  const submitBooking = e => {
    e.preventDefault();
    const phone = new FormData(e.currentTarget).get("phone").trim();
    const p = productById(activeProduct);
    setBookings(items => [...items, { id: p.id, name: loc(p.name), phone, until: Date.now() + 86400000 }]);
    closePanel(); setToast(t("successBooking"));
  };

  const submitAuth = e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (authMode === "register") {
      if (users.some(u => u.phone === data.phone)) { setToast(t("loginError")); return; }
      const nu = { name: data.name.trim(), phone: data.phone.trim(), password: data.password };
      setUsers(us => [...us, nu]); setUser({ name: nu.name, phone: nu.phone }); setToast(t("registered"));
    } else {
      const found = users.find(u => u.phone === data.phone && u.password === data.password);
      if (!found) { setToast(t("loginError")); return; }
      setUser({ name: found.name, phone: found.phone });
    }
    closePanel();
  };

  const submitOrder = e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const items = cart.map(i => ({ ...i, name: loc(productById(i.id)?.name), price: productById(i.id)?.price || 0 }));
    setOrders(o => [...o, {
      number: `AN-${Date.now().toString().slice(-7)}`,
      name: data.name, phone: data.phone,
      address: data.delivery === "pickup" ? t("pickup") : data.address,
      payment: data.payment, total: cartTotal, items, created: Date.now(),
    }]);
    setCart([]); closePanel(); setToast(t("successOrder"));
  };

  return (
    <div className={`app-shell ${theme}`}>
      <Header
        lang={lang} theme={theme} user={user}
        wishlistCount={wishlist.length}
        cartCount={cart.reduce((s, i) => s + i.qty, 0)}
        query={query} mobileMenu={mobileMenu} t={t}
        onSwitchLang={switchLang}
        onToggleTheme={() => setTheme(c => c === "light" ? "dark" : "light")}
        onUserClick={() => user ? (setUser(null), setToast(t("signedOut"))) : (setAuthMode("signIn"), setPanel("auth"))}
        onWishlist={() => setPanel("wishlist")}
        onCart={() => setPanel("cart")}
        onSearch={setQuery}
        onToggleMobileMenu={() => setMobileMenu(o => !o)}
      />

      <main id="top">
        <Hero t={t} />
        <FeatureStrip t={t} />
        <CatalogSection
          t={t} categories={categories} activeCategory={category}
          categoryName={categoryName} sort={sort}
          onCategory={setCategory} onSort={setSort}
          products={filtered} lang={lang} money={money}
          wishlist={wishlist} cart={cart} onWish={toggleWish}
          onAdd={addToCart} onReserve={reserveProduct} onOpen={openProduct}
        />
        <HelpBanner t={t} />
      </main>

      <Footer t={t} />
      <Toast message={toast} />

      <PanelsRouter
        panel={panel} t={t} onClose={closePanel}
        cart={cart} wishlist={wishlist} productById={productById}
        loc={loc} money={money} cartTotal={cartTotal}
        onChangeQty={changeCart} onRemoveFromCart={id => setCart(items => items.filter(i => i.id !== id))}
        onToggleWish={toggleWish} onCheckout={() => setPanel("checkout")}
        activeProduct={activeProduct} reviewRating={reviewRating}
        onRatingChange={setReviewRating} onSubmitReview={submitReview}
        onAddToCart={addToCart} onReserve={reserveProduct}
        authMode={authMode} onSwitchAuthMode={setAuthMode}
        onSubmitAuth={submitAuth} user={user}
        onSubmitBooking={submitBooking} onSubmitOrder={submitOrder}
        lang={lang}
      />
    </div>
  );
}
