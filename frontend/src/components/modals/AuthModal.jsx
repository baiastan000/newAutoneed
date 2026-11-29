import React from "react";

export function AuthModal({ t, authMode, onSwitchMode, onSubmit }) {
  return (
    <div>
      <div className="auth-tabs">
        <button className={authMode === "signIn" ? "active" : ""} onClick={() => onSwitchMode("signIn")}>{t("signIn")}</button>
        <button className={authMode === "register" ? "active" : ""} onClick={() => onSwitchMode("register")}>{t("register")}</button>
      </div>
      <form className="form-stack" onSubmit={onSubmit}>
        {authMode === "register" && <label>{t("name")}<input name="name" required /></label>}
        <label>{t("phone")}<input name="phone" type="tel" required /></label>
        <label>{t("password")}<input name="password" type="password" required /></label>
        <button className="gold-button full-button">
          {authMode === "register" ? t("createAccount") : t("signIn")}
        </button>
      </form>
      <p className="demo-note">{t("demoNote")}</p>
    </div>
  );
}
