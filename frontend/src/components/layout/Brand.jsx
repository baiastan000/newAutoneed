import React from "react";

export function Brand({ href = "#" }) {
  return (
    <a className="brand" href={href}>
      <span className="brand-mark">A<span>N</span></span>
      <span className="brand-copy">
        <strong>Auto<span>Need</span></strong>
        <small>PARTS THAT MOVE YOU</small>
      </span>
    </a>
  );
}
