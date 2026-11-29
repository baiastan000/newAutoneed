import React from "react";

export function BookingModal({ t, productName, onSubmit }) {
  return (
    <form className="form-stack" onSubmit={onSubmit}>
      <p className="muted">{t("bookingText")}<br /><strong>{productName}</strong></p>
      <label>{t("phone")}<input name="phone" type="tel" placeholder="+996 700 000 000" required /></label>
      <button className="gold-button full-button">{t("reserve24")}</button>
    </form>
  );
}
