import React from "react";
import { Overlay } from "./Overlay.jsx";
import { CartDrawer } from "../cart/CartDrawer.jsx";
import { WishlistDrawer } from "../cart/WishlistDrawer.jsx";
import { ModalPanel } from "./ModalPanel.jsx";
import { ProductDetail } from "../product/ProductDetail.jsx";
import { BookingModal } from "../modals/BookingModal.jsx";
import { AuthModal } from "../modals/AuthModal.jsx";
import { CheckoutModal } from "../modals/CheckoutModal.jsx";

export function PanelsRouter({
  panel, t, onClose,
  cart, wishlist, productById, loc, money, cartTotal,
  onChangeQty, onRemoveFromCart, onToggleWish, onCheckout,
  activeProduct, reviewRating, onRatingChange, onSubmitReview, onAddToCart, onReserve,
  authMode, onSwitchAuthMode, onSubmitAuth,
  user, onSubmitBooking, onSubmitOrder, lang,
}) {
  if (!panel) return null;

  const modalTitle = panel === "product" ? t("productDetails")
    : panel === "booking" ? t("bookingTitle")
    : panel === "checkout" ? t("checkoutTitle")
    : t("authTitle");

  return (
    <Overlay onClose={onClose}>
      {panel === "cart" && (
        <CartDrawer t={t} cart={cart} productById={productById} loc={loc} money={money}
          cartTotal={cartTotal} onChangeQty={onChangeQty} onRemove={onRemoveFromCart}
          onCheckout={onCheckout} onClose={onClose} />
      )}
      {panel === "wishlist" && (
        <WishlistDrawer t={t} wishlist={wishlist} productById={productById} loc={loc}
          money={money} onToggleWish={onToggleWish} onClose={onClose} />
      )}
      {!["cart", "wishlist"].includes(panel) && (
        <ModalPanel title={modalTitle} onClose={onClose}>
          {panel === "product" && activeProduct && (() => {
            const p = productById(activeProduct);
            if (!p) return null;
            return (
              <ProductDetail product={p} lang={lang} t={t} money={money}
                reviewRating={reviewRating} onRatingChange={onRatingChange}
                onSubmitReview={onSubmitReview} onAddToCart={onAddToCart} onReserve={onReserve} />
            );
          })()}
          {panel === "booking" && activeProduct && (
            <BookingModal t={t} productName={loc(productById(activeProduct)?.name)} onSubmit={onSubmitBooking} />
          )}
          {panel === "auth" && (
            <AuthModal t={t} authMode={authMode} onSwitchMode={onSwitchAuthMode} onSubmit={onSubmitAuth} />
          )}
          {panel === "checkout" && (
            <CheckoutModal t={t} user={user} cartTotal={cartTotal} money={money} onSubmit={onSubmitOrder} />
          )}
        </ModalPanel>
      )}
    </Overlay>
  );
}
