import React from "react";

export function CheckoutModal({ t, user, cartTotal, money, onSubmit }) {
  return (
    <form className="form-stack" onSubmit={onSubmit}>
      <label>{t("name")}<input name="name" defaultValue={user?.name || ""} required /></label>
      <label>{t("phone")}<input name="phone" type="tel" defaultValue={user?.phone || ""} required /></label>
      <label>{t("deliveryType")}
        <select name="delivery">
          <option value="delivery">{t("delivery")}</option>
          <option value="pickup">{t("pickup")}</option>
        </select>
      </label>
      <label>{t("address")}<input name="address" /></label>
      <label>{t("payment")}
        <select name="payment">
          <option>{t("cash")}</option>
          <option>{t("card")}</option>
        </select>
      </label>
      <div className="total-line">
        <span>{t("total")}</span>
        <strong>{money(cartTotal)}</strong>
      </div>
      <button className="gold-button full-button">{t("placeOrder")}</button>
    </form>
  );
}
