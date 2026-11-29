import React from "react";
import { Icon } from "./Icon.jsx";

export function PanelHeading({ title, onClose }) {
  return (
    <div className="panel-heading">
      <div>
        <small>AUTO NEED</small>
        <h2>{title}</h2>
      </div>
      <button className="close-button" onClick={onClose}>
        <Icon name="close" />
      </button>
    </div>
  );
}
