import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-select{display:block;font-family:var(--font-sans)}
.abv-select__label{display:block;font-size:var(--text-xs);font-weight:var(--weight-semibold);letter-spacing:var(--tracking-caps);text-transform:uppercase;color:var(--text-muted);margin-bottom:var(--space-2)}
.abv-select__wrap{position:relative;display:flex;align-items:center;background:var(--surface-card);border:var(--border-hairline) solid var(--border-default);border-radius:var(--radius-sm);transition:var(--transition-color),box-shadow var(--duration-fast) var(--ease-standard)}
.abv-select__wrap:hover{border-color:var(--ink-400)}
.abv-select__wrap:focus-within{border-color:var(--accent);box-shadow:var(--focus-shadow)}
.abv-select__wrap--sm{height:36px}
.abv-select__wrap--md{height:46px}
.abv-select__wrap--lg{height:54px}
.abv-select__el{appearance:none;-webkit-appearance:none;flex:1;min-width:0;height:100%;border:0;outline:0;background:transparent;font:inherit;font-size:var(--text-base);color:var(--text-body);padding:0 var(--space-8) 0 var(--space-3);cursor:pointer}
.abv-select__wrap--sm .abv-select__el{font-size:var(--text-sm)}
.abv-select__chev{position:absolute;right:var(--space-3);width:9px;height:9px;border-right:1.5px solid var(--ink-600);border-bottom:1.5px solid var(--ink-600);transform:rotate(45deg) translateY(-2px);pointer-events:none}
.abv-select__wrap--disabled{background:var(--surface-muted);opacity:.7}
.abv-select__hint{margin:var(--space-2) 0 0;font-size:var(--text-xs);color:var(--text-subtle)}
`;

export function Select({ label, hint, options = [], size = "md", placeholder, id, className, ...rest }) {
  injectOnce("abv-select", CSS);
  const rid = id || "abv-sel-" + Math.random().toString(36).slice(2, 8);
  return (
    <label className={cx("abv-select", className)} htmlFor={rid}>
      {label ? <span className="abv-select__label">{label}</span> : null}
      <span className={cx("abv-select__wrap", "abv-select__wrap--" + size, rest.disabled && "abv-select__wrap--disabled")}>
        <select id={rid} className="abv-select__el" {...rest}>
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((o) => {
            const value = typeof o === "string" ? o : o.value;
            const text = typeof o === "string" ? o : o.label;
            return <option key={value} value={value}>{text}</option>;
          })}
        </select>
        <span className="abv-select__chev" />
      </span>
      {hint ? <span className="abv-select__hint">{hint}</span> : null}
    </label>
  );
}
