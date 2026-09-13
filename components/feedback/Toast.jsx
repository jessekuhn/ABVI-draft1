import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-toast{display:flex;align-items:flex-start;gap:var(--space-3);background:var(--surface-card);border:var(--border-hairline) solid var(--border-subtle);border-radius:var(--radius-md);box-shadow:var(--shadow-raised);padding:var(--space-4);max-width:420px;font-family:var(--font-sans);animation:abv-toast-in var(--duration-slow) var(--ease-standard)}
.abv-toast__bar{flex:none;width:3px;align-self:stretch;border-radius:var(--radius-pill);background:var(--status-neutral)}
.abv-toast--positive .abv-toast__bar{background:var(--status-positive)}
.abv-toast--attention .abv-toast__bar{background:var(--status-attention)}
.abv-toast--critical .abv-toast__bar{background:var(--status-critical)}
.abv-toast__title{font-size:var(--text-sm);font-weight:var(--weight-semibold);color:var(--text-heading);margin:0 0 2px}
.abv-toast__msg{font-size:var(--text-sm);color:var(--text-muted);margin:0;line-height:var(--leading-normal)}
.abv-toast__close{flex:none;border:0;background:transparent;color:var(--text-subtle);font-size:18px;line-height:1;cursor:pointer;padding:0 2px}
.abv-toast__close:hover{color:var(--text-heading)}
.abv-toast-stack{position:fixed;right:var(--space-6);bottom:var(--space-6);display:flex;flex-direction:column;gap:var(--space-3);z-index:70}
@keyframes abv-toast-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
`;

export function Toast({ tone = "neutral", title, onDismiss, className, children, ...rest }) {
  injectOnce("abv-toast", CSS);
  return (
    <div role="status" className={cx("abv-toast", "abv-toast--" + tone, className)} {...rest}>
      <span className="abv-toast__bar" />
      <div style={{ flex: 1 }}>
        {title ? <p className="abv-toast__title">{title}</p> : null}
        {children ? <p className="abv-toast__msg">{children}</p> : null}
      </div>
      {onDismiss ? <button type="button" className="abv-toast__close" aria-label="Schließen" onClick={onDismiss}>×</button> : null}
    </div>
  );
}

export function ToastStack({ children }) {
  injectOnce("abv-toast", CSS);
  return <div className="abv-toast-stack">{children}</div>;
}
