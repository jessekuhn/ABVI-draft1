import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-iconbtn{display:inline-flex;align-items:center;justify-content:center;border-radius:var(--radius-sm);border:var(--border-hairline) solid transparent;background:transparent;color:var(--text-heading);cursor:pointer;transition:var(--transition-color),transform var(--duration-fast) var(--ease-standard)}
.abv-iconbtn:active:not(:disabled){transform:scale(var(--press-scale))}
.abv-iconbtn:disabled{opacity:.4;cursor:not-allowed}
.abv-iconbtn--sm{width:34px;height:34px}
.abv-iconbtn--md{width:44px;height:44px}
.abv-iconbtn--ghost:hover:not(:disabled){background:var(--surface-muted)}
.abv-iconbtn--outline{border-color:var(--border-default)}
.abv-iconbtn--outline:hover:not(:disabled){border-color:var(--border-strong);background:var(--surface-muted)}
.abv-iconbtn--solid{background:var(--accent);color:var(--accent-on);border-color:var(--accent)}
.abv-iconbtn--solid:hover:not(:disabled){background:var(--accent-hover);border-color:var(--accent-hover)}
.abv-iconbtn--round{border-radius:var(--radius-pill)}
`;

export function IconButton({ icon, label, variant = "ghost", size = "md", round = false, className, ...rest }) {
  injectOnce("abv-iconbutton", CSS);
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cx("abv-iconbtn", "abv-iconbtn--" + variant, "abv-iconbtn--" + size, round && "abv-iconbtn--round", className)}
      {...rest}
    >
      {icon}
    </button>
  );
}
