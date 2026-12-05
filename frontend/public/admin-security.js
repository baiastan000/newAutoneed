(() => {
  const apiBase = document.querySelector('meta[name="api-base"]')?.content || "";
  const apiRoot = `${apiBase.startsWith("%") ? "" : apiBase.replace(/\/+$/, "")}/api/admin`;
  const authKey = "autoneed-admin-auth";
  const copy = {
    ky: {
      title: "Коопсуздук жана профиль",
      description: "Администратор аккаунтунун email дарегин жана сырсөзүн жаңыртыңыз.",
      emailTitle: "Email дарегин өзгөртүү",
      emailDescription: "Өзгөртүүнү ырастоо үчүн учурдагы сырсөздү киргизиңиз.",
      currentEmail: "Учурдагы email",
      newEmail: "Жаңы email",
      currentPassword: "Учурдагы сырсөз",
      saveEmail: "Email сактоо",
      passwordTitle: "Сырсөздү өзгөртүү",
      passwordDescription: "Жаңы сырсөз кеминде 8 белгиден турушу керек.",
      newPassword: "Жаңы сырсөз",
      confirmPassword: "Жаңы сырсөздү ырастаңыз",
      updatePassword: "Сырсөздү жаңылоо",
      show: "Көрсөтүү",
      hide: "Жашыруу",
      saving: "Сакталууда…",
      emailSaved: "Email дареги ийгиликтүү жаңыртылды.",
      passwordSaved: "Сырсөз ийгиликтүү жаңыртылды.",
      invalidEmail: "Email дарегинин форматы туура эмес.",
      wrongPassword: "Учурдагы сырсөз туура эмес.",
      emailExists: "Бул email дареги башка аккаунтта колдонулууда.",
      emailUnchanged: "Жаңы email учурдагы email менен бирдей.",
      passwordInvalid: "Жаңы сырсөз 8ден 128ге чейин белгиден турушу керек.",
      passwordMismatch: "Жаңы сырсөздөр дал келген жок.",
      credentialsChanged: "Аккаунт башка жерде жаңыртылды. Баракты жаңыртып, кайра аракет кылыңыз.",
      adminMissing: "Администратор аккаунту орнотулган эмес.",
      serverError: "Сактоо ишке ашкан жок. Кайра аракет кылыңыз.",
      networkError: "Сервер менен байланышуу мүмкүн болгон жок."
    },
    ru: {
      title: "Безопасность и профиль",
      description: "Изменение email и пароля администратора.",
      emailTitle: "Изменить email",
      emailDescription: "Введите текущий пароль, чтобы подтвердить изменение.",
      currentEmail: "Текущий email",
      newEmail: "Новый email",
      currentPassword: "Текущий пароль",
      saveEmail: "Сохранить email",
      passwordTitle: "Изменить пароль",
      passwordDescription: "Новый пароль должен содержать не менее 8 символов.",
      newPassword: "Новый пароль",
      confirmPassword: "Подтвердите новый пароль",
      updatePassword: "Обновить пароль",
      show: "Показать",
      hide: "Скрыть",
      saving: "Сохранение…",
      emailSaved: "Email успешно изменён.",
      passwordSaved: "Пароль успешно изменён.",
      invalidEmail: "Укажите корректный email.",
      wrongPassword: "Текущий пароль указан неверно.",
      emailExists: "Этот email уже используется другим аккаунтом.",
      emailUnchanged: "Новый email совпадает с текущим.",
      passwordInvalid: "Новый пароль должен содержать от 8 до 128 символов.",
      passwordMismatch: "Новые пароли не совпадают.",
      credentialsChanged: "Данные аккаунта изменились. Обновите страницу и попробуйте ещё раз.",
      adminMissing: "Учётная запись администратора не настроена.",
      serverError: "Не удалось сохранить изменения. Попробуйте ещё раз.",
      networkError: "Не удалось связаться с сервером."
    },
    en: {
      title: "Security and profile",
      description: "Update the administrator email address and password.",
      emailTitle: "Change email",
      emailDescription: "Enter the current password to confirm this change.",
      currentEmail: "Current email",
      newEmail: "New email",
      currentPassword: "Current password",
      saveEmail: "Save email",
      passwordTitle: "Change password",
      passwordDescription: "The new password must be at least 8 characters.",
      newPassword: "New password",
      confirmPassword: "Confirm new password",
      updatePassword: "Update password",
      show: "Show",
      hide: "Hide",
      saving: "Saving…",
      emailSaved: "Email updated successfully.",
      passwordSaved: "Password updated successfully.",
      invalidEmail: "Enter a valid email address.",
      wrongPassword: "The current password is incorrect.",
      emailExists: "This email is already in use.",
      emailUnchanged: "The new email is the same as the current email.",
      passwordInvalid: "The new password must be 8 to 128 characters.",
      passwordMismatch: "The new passwords do not match.",
      credentialsChanged: "The account was updated elsewhere. Refresh and try again.",
      adminMissing: "The administrator account is not configured.",
      serverError: "Could not save your changes. Please try again.",
      networkError: "Could not connect to the server."
    }
  };
  const fields = {
    adminSecurityTitle: "title",
    adminSecurityDescription: "description",
    adminEmailTitle: "emailTitle",
    adminEmailDescription: "emailDescription",
    adminCurrentEmailLabel: "currentEmail",
    adminNewEmailLabel: "newEmail",
    adminEmailCurrentPasswordLabel: "currentPassword",
    adminSaveEmail: "saveEmail",
    adminPasswordTitle: "passwordTitle",
    adminPasswordDescription: "passwordDescription",
    adminPasswordCurrentLabel: "currentPassword",
    adminNewPasswordLabel: "newPassword",
    adminConfirmPasswordLabel: "confirmPassword",
    adminUpdatePassword: "updatePassword"
  };

  function language() {
    const selected = localStorage.getItem("autoneed-language") || document.documentElement.lang;
    return copy[selected] ? selected : "ru";
  }

  function text(key) {
    return copy[language()][key];
  }

  function applyLanguage(selected = language()) {
    const strings = copy[copy[selected] ? selected : "ru"];
    for (const [id, key] of Object.entries(fields)) {
      const element = document.getElementById(id);
      if (element) element.textContent = strings[key];
    }
    document.querySelectorAll(".adm-password-toggle").forEach((button) => {
      const input = document.getElementById(button.dataset.target);
      const label = input?.type === "text" ? strings.hide : strings.show;
      button.textContent = label;
      button.setAttribute("aria-label", label);
    });
  }

  function showToast(message, isError = false) {
    const element = document.createElement("div");
    element.className = `adm-toast${isError ? " adm-toast-error" : ""}`;
    element.setAttribute("role", "status");
    element.textContent = message;
    document.body.append(element);
    setTimeout(() => element.remove(), 3500);
  }

  function errorText(error) {
    const errors = {
      INVALID_EMAIL: "invalidEmail",
      INVALID_CREDENTIALS: "wrongPassword",
      EMAIL_EXISTS: "emailExists",
      EMAIL_UNCHANGED: "emailUnchanged",
      INVALID_PASSWORD: "passwordInvalid",
      CREDENTIALS_CHANGED: "credentialsChanged",
      ADMIN_NOT_CONFIGURED: "adminMissing",
      NETWORK_ERROR: "networkError",
      SERVER_ERROR: "serverError"
    };
    return text(errors[error]) || text("serverError");
  }

  async function request(path, options = {}) {
    const token = sessionStorage.getItem(authKey);
    if (!token || token === "1") {
      sessionStorage.removeItem(authKey);
      window.location.replace("/admin/index.html");
      throw new Error("AUTH_REQUIRED");
    }
    let response;
    try {
      response = await fetch(`${apiRoot}${path}`, {
        ...options,
        headers: {
          Authorization: `Bearer ${token}`,
          ...(options.body ? { "Content-Type": "application/json" } : {}),
          ...options.headers
        }
      });
    } catch {
      throw new Error("NETWORK_ERROR");
    }
    const data = await response.json().catch(() => ({}));
    if (response.status === 401 && data.error !== "INVALID_CREDENTIALS") {
      sessionStorage.removeItem(authKey);
      window.location.replace("/admin/index.html");
      throw new Error("AUTH_REQUIRED");
    }
    if (!response.ok || !data.ok) throw new Error(data.error || "SERVER_ERROR");
    return data;
  }

  async function load() {
    const email = document.getElementById("adminCurrentEmail");
    if (!email) return;
    try {
      const data = await request("/profile");
      email.value = data.email || "";
    } catch (error) {
      if (error.message !== "AUTH_REQUIRED") showToast(errorText(error.message), true);
    }
  }

  async function submitForm(path, payload, button, onSuccess) {
    const originalText = button.textContent;
    button.disabled = true;
    button.textContent = text("saving");
    try {
      await request(path, { method: "POST", body: JSON.stringify(payload) });
      onSuccess();
    } catch (error) {
      if (error.message !== "AUTH_REQUIRED") showToast(errorText(error.message), true);
    } finally {
      button.disabled = false;
      button.textContent = originalText;
      applyLanguage();
    }
  }

  document.getElementById("adminEmailForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const newEmail = form.elements.newEmail.value.trim();
    const currentPassword = form.elements.currentPassword.value;
    void submitForm("/profile/email", { newEmail, currentPassword }, document.getElementById("adminSaveEmail"), () => {
      form.reset();
      document.getElementById("adminCurrentEmail").value = newEmail.toLowerCase();
      showToast(text("emailSaved"));
    });
  });

  document.getElementById("adminPasswordForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const newPassword = form.elements.newPassword.value;
    const confirmPassword = form.elements.confirmPassword.value;
    if (newPassword !== confirmPassword) {
      showToast(text("passwordMismatch"), true);
      return;
    }
    void submitForm("/profile/password", {
      currentPassword: form.elements.currentPassword.value,
      newPassword
    }, document.getElementById("adminUpdatePassword"), () => {
      form.reset();
      const input = document.getElementById("adminNewPassword");
      if (input) input.type = "password";
      applyLanguage();
      showToast(text("passwordSaved"));
    });
  });

  document.querySelectorAll(".adm-password-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.target);
      if (!input) return;
      input.type = input.type === "password" ? "text" : "password";
      applyLanguage();
    });
  });

  window.AdminSecurity = { applyLanguage, load };
  applyLanguage();
})();
