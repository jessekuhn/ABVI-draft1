import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-tag{display:inline-flex;align-items:center;gap:var(--space-2);font-family:var(--font-sans);font-size:var(--text-sm);font-weight:var(--weight-semibold);color:var(--text-muted);background:transparent;border:var(--border-hairline) solid var(--border-default);border-radius:var(--radius-pill);padding:5px var(--space-4);cursor:default;transition:var(--transition-color)}
.abv-tag--clickable{cursor:pointer}
.abv-tag--clickable:hover{border-color:var(--border-strong);color:var(--text-heading)}
.abv-tag--selected{background:var(--oxford-blue);border-color:var(--oxford-blue);color:var(--white)}
.abv-tag--selected:hover{background:var(--navy-600);border-color:var(--navy-600);color:var(--white)}
.abv-tag__remove{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border:0;background:none;padding:0;color:inherit;cursor:pointer;opacity:.6;font-size:15px;line-height:1}
.abv-tag__remove:hover{opacity:1}
`;

export function Tag({ selected = false, onClick, onRemove, className, children, ...rest }) {
  injectOnce("abv-tag", CSS);
  const clickable = Boolean(onClick);
  const Comp = clickable ? "button" : "span";
  return (
    <Comp
      type={clickable ? "button" : undefined}
      onClick={onClick}
      aria-pressed={clickable ? selected : undefined}
      className={cx("abv-tag", clickable && "abv-tag--clickable", selected && "abv-tag--selected", className)}
      {...rest}
    >
      <span>{children}</span>
      {onRemove ? (
        <span
          role="button"
          tabIndex={0}
          aria-label="Entfernen"
          className="abv-tag__remove"
          onClick={(e) => { e.stopPropagation(); onRemove(e); }}
        >
          ×
        </span>
      ) : null}
    </Comp>
  );
}
