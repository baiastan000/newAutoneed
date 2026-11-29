import React from "react";

export function Toast({ message }) {
  if (!message) return null;
  return <div className="toast-message" role="status">{message}</div>;
}
