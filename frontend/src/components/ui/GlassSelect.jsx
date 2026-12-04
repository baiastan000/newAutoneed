import React, { useEffect, useId, useRef, useState } from "react";

export function GlassSelect({ value, defaultValue, options, onChange, name, ariaLabel, className = "" }) {
  const [open, setOpen] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? options[0]?.value);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const menuId = useId();
  const currentValue = value === undefined ? uncontrolledValue : value;
  const selected = options.find((option) => String(option.value) === String(currentValue)) || options[0];

  useEffect(() => {
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (open && event.key === "Escape" && rootRef.current?.contains(event.target)) {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) menuRef.current?.querySelector('[aria-selected="true"]')?.focus();
  }, [open]);

  function handleTriggerKeyDown(event) {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
      event.preventDefault();
      setOpen(true);
      if (event.key === "ArrowUp") {
        requestAnimationFrame(() => menuRef.current?.querySelector('[role="option"]:last-child')?.focus());
      }
    }
  }

  function handleOptionKeyDown(event, index) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = Math.max(0, Math.min(index + (event.key === "ArrowDown" ? 1 : -1), options.length - 1));
      menuRef.current?.querySelectorAll('[role="option"]')[next]?.focus();
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      menuRef.current?.querySelector(event.key === "Home" ? '[role="option"]:first-child' : '[role="option"]:last-child')?.focus();
    }
  }

  return (
    <span className={`glass-select glass-select--local ${className}`.trim()} ref={rootRef}>
      {name && <input type="hidden" name={name} value={selected?.value ?? ""} />}
      <button
        ref={triggerRef}
        className="glass-select-trigger"
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className="glass-select-value">{selected?.label ?? ""}</span>
        <span className="glass-select-arrow" aria-hidden="true">⌄</span>
      </button>
      <span className="glass-select-menu glass-select-menu--local" id={menuId} role="listbox" hidden={!open} ref={menuRef}>
          {options.map((option, index) => (
            <button
              className="glass-select-option"
              key={option.value}
              type="button"
              role="option"
              aria-selected={String(option.value) === String(selected?.value)}
              aria-disabled={Boolean(option.disabled)}
              disabled={Boolean(option.disabled)}
              onClick={() => {
                if (option.disabled) return;
                if (value === undefined) setUncontrolledValue(option.value);
                onChange?.(option.value);
                setOpen(false);
                triggerRef.current?.focus();
              }}
              onKeyDown={(event) => handleOptionKeyDown(event, index)}
            >
              {option.label}
            </button>
          ))}
      </span>
    </span>
  );
}
