import React from "react";
import { GlassSelect } from "../ui/GlassSelect.jsx";

export function CheckoutModal({ t, user, cartTotal, money, onSubmit }) {
  return (
    <form className="form-stack" onSubmit={onSubmit}>
      <label>{t("name")}<input name="name" defaultValue={user?.name || ""} required /></label>
      <label>{t("phone")}<input name="phone" type="tel" defaultValue={user?.phone || ""} required /></label>
      <div className="glass-select-field"><span>{t("deliveryType")}</span>
        <GlassSelect ariaLabel={t("deliveryType")} name="delivery" defaultValue="delivery" options={[
          { value: "delivery", label: t("delivery") },
          { value: "pickup", label: t("pickup") },
        ]} />
      </div>
      <label>{t("address")}<input name="address" /></label>
      <div className="glass-select-field"><span>{t("payment")}</span>
        <GlassSelect ariaLabel={t("payment")} name="payment" defaultValue="cash" options={[
          { value: "cash", label: t("cash") },
          { value: "card", label: t("card") },
        ]} />
      </div>
      <div className="total-line">
        <span>{t("total")}</span>
        <strong>{money(cartTotal)}</strong>
      </div>
      <button className="gold-button full-button">{t("placeOrder")}</button>
    </form>
  );
}
