import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-tabs{display:flex;gap:var(--space-6);font-family:var(--font-sans);border-bottom:var(--border-hairline) solid var(--border-subtle)}
.abv-tabs__tab{position:relative;appearance:none;border:0;background:none;padding:0 0 var(--space-3);font-size:var(--text-sm);font-weight:var(--weight-semibold);letter-spacing:var(--tracking-wide);color:var(--text-muted);cursor:pointer;transition:var(--transition-color)}
.abv-tabs__tab:hover{color:var(--text-heading)}
.abv-tabs__tab[aria-selected=true]{color:var(--text-heading)}
.abv-tabs__tab[aria-selected=true]::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:var(--border-medium);background:var(--accent)}
.abv-tabs--pill{border-bottom:0;gap:var(--space-2);background:var(--surface-muted);padding:var(--space-1);border-radius:var(--radius-pill);display:inline-flex}
.abv-tabs--pill .abv-tabs__tab{padding:var(--space-2) var(--space-5);border-radius:var(--radius-pill)}
.abv-tabs--pill .abv-tabs__tab[aria-selected=true]{background:var(--surface-card);color:var(--text-heading);box-shadow:var(--shadow-sm)}
.abv-tabs--pill .abv-tabs__tab[aria-selected=true]::after{display:none}
.abv-tabs__count{margin-left:var(--space-2);font-size:var(--text-xs);color:var(--text-subtle);font-weight:var(--weight-regular)}
`;

export function Tabs({ items = [], value, onChange, variant = "underline", className }) {
  injectOnce("abv-tabs", CSS);
  return (
    <div role="tablist" className={cx("abv-tabs", variant === "pill" && "abv-tabs--pill", className)}>
      {items.map((it) => {
        const id = typeof it === "string" ? it : it.value;
        const label = typeof it === "string" ? it : it.label;
        const count = typeof it === "string" ? undefined : it.count;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={value === id}
            className="abv-tabs__tab"
            onClick={() => onChange && onChange(id)}
          >
            {label}
            {count !== undefined ? <span className="abv-tabs__count">{count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
