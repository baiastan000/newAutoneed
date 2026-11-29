import React from "react";
import { PanelHeading } from "../ui/PanelHeading.jsx";

export function DrawerPanel({ title, onClose, children }) {
  return (
    <aside className="drawer" role="dialog">
      <PanelHeading title={title} onClose={onClose} />
      <div className="drawer-content">{children}</div>
    </aside>
  );
}
