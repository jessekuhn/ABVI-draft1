import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-dialog__scrim{position:fixed;inset:0;background:var(--scrim-flat);backdrop-filter:var(--glass-blur);display:flex;align-items:center;justify-content:center;padding:var(--space-6);z-index:60;animation:abv-fade var(--duration-base) var(--ease-standard)}
.abv-dialog{background:var(--surface-card);border-radius:var(--radius-md);box-shadow:var(--shadow-overlay);width:100%;max-height:88vh;overflow:auto;animation:abv-rise var(--duration-slow) var(--ease-standard)}
.abv-dialog--sm{max-width:420px}
.abv-dialog--md{max-width:560px}
.abv-dialog--lg{max-width:760px}
.abv-dialog__head{display:flex;align-items:flex-start;gap:var(--space-4);padding:var(--space-6) var(--space-6) 0}
.abv-dialog__title{flex:1;font-size:var(--text-xl);font-weight:var(--weight-semibold);color:var(--text-heading);margin:0;line-height:var(--leading-snug)}
.abv-dialog__eyebrow{font-size:var(--text-xs);font-weight:var(--weight-semibold);letter-spacing:var(--tracking-caps);text-transform:uppercase;color:var(--text-accent);margin:0 0 var(--space-2)}
.abv-dialog__close{flex:none;width:32px;height:32px;border:0;background:transparent;color:var(--text-muted);font-size:22px;line-height:1;cursor:pointer;border-radius:var(--radius-sm)}
.abv-dialog__close:hover{background:var(--surface-muted);color:var(--text-heading)}
.abv-dialog__body{padding:var(--space-4) var(--space-6) var(--space-6);color:var(--text-body)}
.abv-dialog__foot{display:flex;justify-content:flex-end;gap:var(--space-3);padding:var(--space-4) var(--space-6);border-top:var(--border-hairline) solid var(--border-subtle)}
@keyframes abv-fade{from{opacity:0}to{opacity:1}}
@keyframes abv-rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
`;

export function Dialog({ open = false, title, eyebrow, size = "md", onClose, footer, className, children }) {
  injectOnce("abv-dialog", CSS);
  if (!open) return null;
  return (
    <div className="abv-dialog__scrim" onClick={onClose} role="presentation">
      <div
        className={cx("abv-dialog", "abv-dialog--" + size, className)}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="abv-dialog__head">
          <div style={{ flex: 1 }}>
            {eyebrow ? <p className="abv-dialog__eyebrow">{eyebrow}</p> : null}
            {title ? <h2 className="abv-dialog__title">{title}</h2> : null}
          </div>
          {onClose ? <button type="button" className="abv-dialog__close" aria-label="Schließen" onClick={onClose}>×</button> : null}
        </div>
        <div className="abv-dialog__body">{children}</div>
        {footer ? <div className="abv-dialog__foot">{footer}</div> : null}
      </div>
    </div>
  );
}
