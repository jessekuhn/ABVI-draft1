import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-check{display:inline-flex;align-items:flex-start;gap:var(--space-3);font-family:var(--font-sans);font-size:var(--text-sm);line-height:var(--leading-normal);color:var(--text-body);cursor:pointer}
.abv-check--disabled{opacity:.5;cursor:not-allowed}
.abv-check input{position:absolute;opacity:0;width:0;height:0}
.abv-check__box{flex:none;width:20px;height:20px;margin-top:1px;border:var(--border-medium) solid var(--border-default);border-radius:var(--radius-xs);background:var(--surface-card);display:inline-flex;align-items:center;justify-content:center;transition:var(--transition-color)}
.abv-check:hover .abv-check__box{border-color:var(--ink-600)}
.abv-check input:focus-visible + .abv-check__box{outline:2px solid var(--focus-ring);outline-offset:2px}
.abv-check input:checked + .abv-check__box{background:var(--accent);border-color:var(--accent)}
.abv-check__tick{width:11px;height:6px;border-left:2px solid var(--white);border-bottom:2px solid var(--white);transform:rotate(-45deg) translate(1px,-2px);opacity:0;transition:opacity var(--duration-fast) var(--ease-standard)}
.abv-check input:checked + .abv-check__box .abv-check__tick{opacity:1}
.abv-check__text{display:block}
.abv-check__desc{display:block;color:var(--text-subtle);font-size:var(--text-xs);margin-top:2px}
`;

export function Checkbox({ label, description, className, ...rest }) {
  injectOnce("abv-checkbox", CSS);
  return (
    <label className={cx("abv-check", rest.disabled && "abv-check--disabled", className)}>
      <input type="checkbox" {...rest} />
      <span className="abv-check__box"><span className="abv-check__tick" /></span>
      <span className="abv-check__text">
        {label}
        {description ? <span className="abv-check__desc">{description}</span> : null}
      </span>
    </label>
  );
}
