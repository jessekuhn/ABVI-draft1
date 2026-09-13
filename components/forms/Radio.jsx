import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-radio{display:inline-flex;align-items:flex-start;gap:var(--space-3);font-family:var(--font-sans);font-size:var(--text-sm);line-height:var(--leading-normal);color:var(--text-body);cursor:pointer}
.abv-radio--disabled{opacity:.5;cursor:not-allowed}
.abv-radio input{position:absolute;opacity:0;width:0;height:0}
.abv-radio__dot{flex:none;width:20px;height:20px;margin-top:1px;border:var(--border-medium) solid var(--border-default);border-radius:var(--radius-pill);background:var(--surface-card);display:inline-flex;align-items:center;justify-content:center;transition:var(--transition-color)}
.abv-radio:hover .abv-radio__dot{border-color:var(--ink-600)}
.abv-radio input:focus-visible + .abv-radio__dot{outline:2px solid var(--focus-ring);outline-offset:2px}
.abv-radio input:checked + .abv-radio__dot{border-color:var(--accent)}
.abv-radio__dot::after{content:"";width:10px;height:10px;border-radius:var(--radius-pill);background:var(--accent);transform:scale(0);transition:transform var(--duration-fast) var(--ease-standard)}
.abv-radio input:checked + .abv-radio__dot::after{transform:scale(1)}
.abv-radio__desc{display:block;color:var(--text-subtle);font-size:var(--text-xs);margin-top:2px}
.abv-radiogroup{display:flex;flex-direction:column;gap:var(--space-3)}
.abv-radiogroup--row{flex-direction:row;gap:var(--space-6);flex-wrap:wrap}
.abv-radiogroup__legend{font-size:var(--text-xs);font-weight:var(--weight-semibold);letter-spacing:var(--tracking-caps);text-transform:uppercase;color:var(--text-muted);margin-bottom:var(--space-1)}
`;

export function Radio({ label, description, className, ...rest }) {
  injectOnce("abv-radio", CSS);
  return (
    <label className={cx("abv-radio", rest.disabled && "abv-radio--disabled", className)}>
      <input type="radio" {...rest} />
      <span className="abv-radio__dot" />
      <span>
        {label}
        {description ? <span className="abv-radio__desc">{description}</span> : null}
      </span>
    </label>
  );
}

export function RadioGroup({ legend, direction = "column", className, children }) {
  injectOnce("abv-radio", CSS);
  return (
    <div role="radiogroup" className={cx("abv-radiogroup", direction === "row" && "abv-radiogroup--row", className)}>
      {legend ? <span className="abv-radiogroup__legend">{legend}</span> : null}
      {children}
    </div>
  );
}
