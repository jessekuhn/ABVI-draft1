import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-badge{display:inline-flex;align-items:center;gap:var(--space-1);font-family:var(--font-sans);font-weight:var(--weight-semibold);font-size:var(--text-2xs);letter-spacing:var(--tracking-caps);text-transform:uppercase;padding:3px var(--space-2);border-radius:var(--radius-xs);border:var(--border-hairline) solid transparent;line-height:1.6}
.abv-badge--md{font-size:var(--text-xs);padding:4px var(--space-3)}
.abv-badge--soft-neutral{background:var(--status-neutral-soft);color:var(--ink-700)}
.abv-badge--soft-positive{background:var(--status-positive-soft);color:var(--green-700)}
.abv-badge--soft-attention{background:var(--status-attention-soft);color:var(--brown-700)}
.abv-badge--soft-critical{background:var(--status-critical-soft);color:var(--red-700)}
.abv-badge--soft-accent{background:var(--surface-tan);color:var(--brown-800)}
.abv-badge--solid-neutral{background:var(--ink-700);color:var(--white)}
.abv-badge--solid-positive{background:var(--status-positive);color:var(--white)}
.abv-badge--solid-attention{background:var(--accent);color:var(--white)}
.abv-badge--solid-critical{background:var(--status-critical);color:var(--white)}
.abv-badge--solid-accent{background:var(--oxford-blue);color:var(--white)}
.abv-badge--outline-neutral{border-color:var(--border-default);color:var(--text-muted)}
.abv-badge--outline-positive{border-color:var(--status-positive);color:var(--green-700)}
.abv-badge--outline-attention{border-color:var(--accent);color:var(--brown-700)}
.abv-badge--outline-critical{border-color:var(--status-critical);color:var(--red-700)}
.abv-badge--outline-accent{border-color:var(--oxford-blue);color:var(--oxford-blue)}
`;

export function Badge({ tone = "neutral", variant = "soft", size = "sm", className, children, ...rest }) {
  injectOnce("abv-badge", CSS);
  return (
    <span className={cx("abv-badge", "abv-badge--" + size, "abv-badge--" + variant + "-" + tone, className)} {...rest}>
      {children}
    </span>
  );
}
