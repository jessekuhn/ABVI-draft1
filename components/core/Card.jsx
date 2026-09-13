import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-card{position:relative;background:var(--surface-card);border:var(--border-hairline) solid var(--border-subtle);border-radius:var(--radius-md);box-shadow:var(--shadow-card);transition:var(--transition-color),box-shadow var(--duration-base) var(--ease-standard),transform var(--duration-base) var(--ease-standard);overflow:hidden}
.abv-card--flat{box-shadow:none}
.abv-card--outline{box-shadow:none;border-color:var(--border-default)}
.abv-card--muted{background:var(--surface-muted);border-color:transparent;box-shadow:none}
.abv-card--dark{background:var(--surface-dark);border-color:transparent;box-shadow:none;color:var(--white)}
.abv-card--deep{background:var(--surface-dark-deep);border-color:transparent;box-shadow:none;color:var(--white)}
.abv-card--corner{border-radius:var(--radius-md) var(--radius-panel) var(--radius-md) var(--radius-md)}
.abv-card--interactive{cursor:pointer}
.abv-card--interactive:hover{box-shadow:var(--shadow-raised);transform:translateY(-2px)}
.abv-card--interactive:focus-visible{outline:2px solid var(--focus-ring);outline-offset:2px}
.abv-card__body{padding:var(--space-6)}
.abv-card__body--lg{padding:var(--space-8)}
.abv-card__body--none{padding:0}
.abv-card__eyebrow{font-size:var(--text-xs);font-weight:var(--weight-semibold);letter-spacing:var(--tracking-caps);text-transform:uppercase;color:var(--text-accent);margin:0 0 var(--space-3)}
.abv-card--dark .abv-card__eyebrow,.abv-card--deep .abv-card__eyebrow{color:var(--tan)}
.abv-card__title{font-size:var(--text-lg);font-weight:var(--weight-semibold);color:var(--text-heading);margin:0 0 var(--space-3);line-height:var(--leading-snug)}
.abv-card--dark .abv-card__title,.abv-card--deep .abv-card__title{color:var(--white)}
.abv-card__footer{padding:var(--space-4) var(--space-6);border-top:var(--border-hairline) solid var(--border-subtle);display:flex;align-items:center;gap:var(--space-3)}
.abv-card--dark .abv-card__footer,.abv-card--deep .abv-card__footer{border-color:var(--border-inverse)}
`;

export function Card({
  variant = "default",
  padding = "md",
  corner = false,
  interactive = false,
  eyebrow,
  title,
  media,
  footer,
  className,
  children,
  ...rest
}) {
  injectOnce("abv-card", CSS);
  const isDark = variant === "dark" || variant === "deep";
  return (
    <div
      className={cx("abv-card", "abv-card--" + variant, corner && "abv-card--corner", interactive && "abv-card--interactive", isDark && "on-dark", className)}
      tabIndex={interactive ? 0 : undefined}
      {...rest}
    >
      {media}
      <div className={cx("abv-card__body", padding === "lg" && "abv-card__body--lg", padding === "none" && "abv-card__body--none")}>
        {eyebrow ? <p className="abv-card__eyebrow">{eyebrow}</p> : null}
        {title ? <h3 className="abv-card__title">{title}</h3> : null}
        {children}
      </div>
      {footer ? <div className="abv-card__footer">{footer}</div> : null}
    </div>
  );
}
