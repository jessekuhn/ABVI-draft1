import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-switch{display:inline-flex;align-items:center;gap:var(--space-3);font-family:var(--font-sans);font-size:var(--text-sm);color:var(--text-body);cursor:pointer}
.abv-switch--disabled{opacity:.5;cursor:not-allowed}
.abv-switch input{position:absolute;opacity:0;width:0;height:0}
.abv-switch__track{flex:none;width:44px;height:24px;border-radius:var(--radius-pill);background:var(--neutral-300);position:relative;transition:background-color var(--duration-base) var(--ease-standard)}
.abv-switch__knob{position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:var(--radius-pill);background:var(--white);box-shadow:var(--shadow-sm);transition:transform var(--duration-base) var(--ease-standard)}
.abv-switch input:checked + .abv-switch__track{background:var(--accent)}
.abv-switch input:checked + .abv-switch__track .abv-switch__knob{transform:translateX(20px)}
.abv-switch input:focus-visible + .abv-switch__track{outline:2px solid var(--focus-ring);outline-offset:2px}
`;

export function Switch({ label, className, ...rest }) {
  injectOnce("abv-switch", CSS);
  return (
    <label className={cx("abv-switch", rest.disabled && "abv-switch--disabled", className)}>
      <input type="checkbox" role="switch" {...rest} />
      <span className="abv-switch__track"><span className="abv-switch__knob" /></span>
      {label ? <span>{label}</span> : null}
    </label>
  );
}
