import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--space-2);font-family:var(--font-sans);font-weight:var(--weight-semibold);letter-spacing:var(--tracking-wide);border:var(--border-hairline) solid transparent;border-radius:var(--radius-sm);cursor:pointer;text-decoration:none;transition:var(--transition-color),transform var(--duration-fast) var(--ease-standard);white-space:nowrap}
.abv-btn:focus-visible{outline:2px solid var(--focus-ring);outline-offset:2px}
.abv-btn:active:not(:disabled){transform:scale(var(--press-scale))}
.abv-btn[disabled],.abv-btn[aria-disabled=true]{cursor:not-allowed;opacity:.45;transform:none}
.abv-btn--sm{height:34px;padding:0 var(--space-4);font-size:var(--text-xs);letter-spacing:var(--tracking-caps);text-transform:uppercase}
.abv-btn--md{height:44px;padding:0 var(--space-6);font-size:var(--text-sm)}
.abv-btn--lg{height:54px;padding:0 var(--space-8);font-size:var(--text-base)}
.abv-btn--full{width:100%}
.abv-btn--primary{background:var(--accent);color:var(--accent-on);border-color:var(--accent)}
.abv-btn--primary:hover:not([disabled]){background:var(--accent-hover);border-color:var(--accent-hover)}
.abv-btn--primary:active:not([disabled]){background:var(--accent-press);border-color:var(--accent-press)}
.abv-btn--secondary{background:transparent;color:var(--text-heading);border-color:var(--border-strong)}
.abv-btn--secondary:hover:not([disabled]){background:var(--text-heading);color:var(--surface-page)}
.abv-btn--ghost{background:transparent;color:var(--text-accent);border-color:transparent}
.abv-btn--ghost:hover:not([disabled]){background:var(--accent-soft)}
.abv-btn--inverse{background:var(--white);color:var(--oxford-blue);border-color:var(--white)}
.abv-btn--inverse:hover:not([disabled]){background:var(--tan);border-color:var(--tan)}
.abv-btn__icon{display:inline-flex;align-items:center}
`;

export function Button({
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  fullWidth = false,
  href,
  disabled = false,
  className,
  children,
  ...rest
}) {
  injectOnce("abv-button", CSS);
  const cls = cx("abv-btn", "abv-btn--" + variant, "abv-btn--" + size, fullWidth && "abv-btn--full", className);
  const inner = (
    <>
      {iconLeft ? <span className="abv-btn__icon">{iconLeft}</span> : null}
      <span>{children}</span>
      {iconRight ? <span className="abv-btn__icon">{iconRight}</span> : null}
    </>
  );
  if (href) {
    return (
      <a className={cls} href={disabled ? undefined : href} aria-disabled={disabled || undefined} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" className={cls} disabled={disabled} {...rest}>
      {inner}
    </button>
  );
}
