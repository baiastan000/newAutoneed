import React from "react";
import { PanelHeading } from "../ui/PanelHeading.jsx";

export function ModalPanel({ title, onClose, children }) {
  return (
    <section className="modal-card" role="dialog">
      <PanelHeading title={title} onClose={onClose} />
      {children}
    </section>
  );
}
