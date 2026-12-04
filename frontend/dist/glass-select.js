(() => {
  let activeSelect = null;
  let nextMenuId = 0;

  const getOptions = (select) => Array.from(select.options).map((option) => ({
    value: option.value,
    label: option.textContent.trim(),
    disabled: option.disabled,
    selected: option.selected,
  }));

  function closeActiveSelect() {
    if (!activeSelect) return;
    activeSelect.trigger.setAttribute("aria-expanded", "false");
    activeSelect.menu.remove();
    activeSelect = null;
  }

  function focusOption(menu, index) {
    const options = Array.from(menu.querySelectorAll('[role="option"]:not([aria-disabled="true"])'));
    if (options.length) options[Math.max(0, Math.min(index, options.length - 1))].focus();
  }

  function optionLabel(select) {
    if (select.getAttribute("aria-label")) return select.getAttribute("aria-label");
    const label = select.labels?.[0];
    if (!label) return select.name || "Choose an option";
    const copy = label.cloneNode(true);
    copy.querySelectorAll("select,.glass-select").forEach((element) => element.remove());
    return copy.textContent.trim() || select.name || "Choose an option";
  }

  function enhanceSelect(select) {
    if (select.dataset.glassSelectEnhanced === "true" || !select.parentNode) return;
    select.dataset.glassSelectEnhanced = "true";

    const wrapper = document.createElement("span");
    wrapper.className = `glass-select${select.classList.contains("adm-language") ? " glass-select-compact" : ""}`;
    wrapper.dataset.glassSelect = "";
    select.before(wrapper);
    wrapper.append(select);

    const trigger = document.createElement("button");
    trigger.className = "glass-select-trigger";
    trigger.type = "button";
    trigger.setAttribute("role", "combobox");
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-label", optionLabel(select));

    const value = document.createElement("span");
    value.className = "glass-select-value";
    const arrow = document.createElement("span");
    arrow.className = "glass-select-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "⌄";
    trigger.append(value, arrow);

    const menu = document.createElement("div");
    menu.className = "glass-select-menu glass-select-menu--portal";
    menu.id = `glass-select-menu-${++nextMenuId}`;
    menu.setAttribute("role", "listbox");
    menu.hidden = true;
    trigger.setAttribute("aria-controls", menu.id);
    wrapper.append(trigger);

    select.classList.add("glass-select-native");
    select.tabIndex = -1;
    select.setAttribute("aria-hidden", "true");

    function syncValue() {
      const options = getOptions(select);
      const selectedIndex = Math.max(0, options.findIndex((option) => option.selected));
      const selected = options[selectedIndex];
      value.textContent = selected?.label || "";
      menu.replaceChildren();

      options.forEach((option, index) => {
        const row = document.createElement("button");
        row.className = "glass-select-option";
        row.type = "button";
        row.setAttribute("role", "option");
        row.setAttribute("aria-selected", String(index === selectedIndex));
        row.setAttribute("aria-disabled", String(option.disabled));
        row.tabIndex = option.disabled ? -1 : 0;
        row.textContent = option.label;
        row.addEventListener("click", () => {
          if (option.disabled) return;
          if (select.value !== option.value) {
            select.value = option.value;
            select.dispatchEvent(new Event("input", { bubbles: true }));
            select.dispatchEvent(new Event("change", { bubbles: true }));
          }
          closeActiveSelect();
          trigger.focus();
        });
        row.addEventListener("keydown", (event) => {
          const enabled = Array.from(menu.querySelectorAll('[role="option"]:not([aria-disabled="true"])'));
          const currentIndex = enabled.indexOf(row);
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            focusOption(menu, currentIndex + (event.key === "ArrowDown" ? 1 : -1));
          } else if (event.key === "Home" || event.key === "End") {
            event.preventDefault();
            focusOption(menu, event.key === "Home" ? 0 : enabled.length - 1);
          } else if (event.key === "Escape") {
            event.preventDefault();
            closeActiveSelect();
            trigger.focus();
          }
        });
        menu.append(row);
      });
    }

    function openMenu() {
      if (activeSelect?.wrapper === wrapper) {
        closeActiveSelect();
        return;
      }
      closeActiveSelect();
      syncValue();
      document.body.append(menu);
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");

      const rect = trigger.getBoundingClientRect();
      const height = Math.min(menu.scrollHeight, window.innerHeight - 16);
      const top = window.innerHeight - rect.bottom < height + 8 && rect.top > height + 8
        ? rect.top - height - 6
        : Math.min(rect.bottom + 6, window.innerHeight - height - 8);
      const left = Math.max(8, Math.min(rect.left, window.innerWidth - rect.width - 8));
      menu.style.left = `${left}px`;
      menu.style.top = `${Math.max(8, top)}px`;
      menu.style.width = `${rect.width}px`;
      activeSelect = { wrapper, trigger, menu };
      const selectedIndex = getOptions(select).findIndex((option) => option.selected);
      requestAnimationFrame(() => focusOption(menu, Math.max(0, selectedIndex)));
    }

    trigger.addEventListener("click", openMenu);
    trigger.addEventListener("keydown", (event) => {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        if (menu.hidden) openMenu();
        else focusOption(menu, event.key === "ArrowUp" ? getOptions(select).length - 1 : 0);
      } else if (event.key === "Escape") {
        closeActiveSelect();
      }
    });
    select.addEventListener("change", syncValue);
    syncValue();
  }

  function scan(root) {
    if (root instanceof Element) enhanceTooltip(root);
    root.querySelectorAll?.("[title]").forEach(enhanceTooltip);
    if (root instanceof HTMLSelectElement) enhanceSelect(root);
    root.querySelectorAll?.("select").forEach(enhanceSelect);
  }

  function enhanceTooltip(element) {
    const text = element.getAttribute("title")?.trim();
    if (!text) return;
    element.dataset.glassTooltip = text;
    if (!element.hasAttribute("aria-label") && !element.textContent.trim() && !element.querySelector("img[alt]")) {
      element.setAttribute("aria-label", text);
    }
    element.removeAttribute("title");
  }

  scan(document);
  new MutationObserver((records) => {
    records.forEach((record) => {
      if (record.type === "attributes") enhanceTooltip(record.target);
      record.removedNodes.forEach((node) => {
        if (activeSelect && (node === activeSelect.wrapper || node.contains?.(activeSelect.wrapper))) closeActiveSelect();
      });
      record.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) scan(node);
      });
    });
  }).observe(document.body, { attributes: true, attributeFilter: ["title"], childList: true, subtree: true });

  document.addEventListener("pointerdown", (event) => {
    if (activeSelect && !activeSelect.wrapper.contains(event.target) && !activeSelect.menu.contains(event.target)) {
      closeActiveSelect();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeActiveSelect();
  });
  document.addEventListener("scroll", (event) => {
    if (activeSelect && !activeSelect.menu.contains(event.target)) closeActiveSelect();
  }, true);
  window.addEventListener("resize", closeActiveSelect);
})();
