import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-field{display:block;font-family:var(--font-sans)}
.abv-field__label{display:block;font-size:var(--text-xs);font-weight:var(--weight-semibold);letter-spacing:var(--tracking-caps);text-transform:uppercase;color:var(--text-muted);margin-bottom:var(--space-2)}
.abv-field__req{color:var(--accent);margin-left:2px}
.abv-field__wrap{display:flex;align-items:center;gap:var(--space-2);background:var(--surface-card);border:var(--border-hairline) solid var(--border-default);border-radius:var(--radius-sm);padding:0 var(--space-3);transition:var(--transition-color),box-shadow var(--duration-fast) var(--ease-standard)}
.abv-field__wrap:hover{border-color:var(--ink-400)}
.abv-field__wrap:focus-within{border-color:var(--accent);box-shadow:var(--focus-shadow)}
.abv-field__wrap--error{border-color:var(--status-critical)}
.abv-field__wrap--disabled{background:var(--surface-muted);border-color:var(--border-subtle);opacity:.7}
.abv-field__input{flex:1;min-width:0;border:0;outline:0;background:transparent;font:inherit;font-size:var(--text-base);color:var(--text-body);padding:0}
.abv-field__input::placeholder{color:var(--text-subtle)}
.abv-field__wrap--sm{height:36px}
.abv-field__wrap--sm .abv-field__input{font-size:var(--text-sm)}
.abv-field__wrap--md{height:46px}
.abv-field__wrap--lg{height:54px}
.abv-field__affix{color:var(--text-subtle);display:inline-flex;align-items:center;font-size:var(--text-sm)}
.abv-field__hint{margin:var(--space-2) 0 0;font-size:var(--text-xs);color:var(--text-subtle)}
.abv-field__hint--error{color:var(--status-critical)}
.abv-field textarea.abv-field__input{padding:var(--space-3) 0;resize:vertical;line-height:var(--leading-normal)}
.abv-field__wrap--area{height:auto;align-items:flex-start}
`;

export function Input({
  label,
  hint,
  error,
  required = false,
  size = "md",
  prefix,
  suffix,
  multiline = false,
  rows = 4,
  id,
  className,
  ...rest
}) {
  injectOnce("abv-input", CSS);
  const rid = id || "abv-in-" + Math.random().toString(36).slice(2, 8);
  const disabled = Boolean(rest.disabled);
  const InputTag = multiline ? "textarea" : "input";
  return (
    <label className={cx("abv-field", className)} htmlFor={rid}>
      {label ? (
        <span className="abv-field__label">
          {label}
          {required ? <span className="abv-field__req">*</span> : null}
        </span>
      ) : null}
      <span className={cx("abv-field__wrap", "abv-field__wrap--" + size, multiline && "abv-field__wrap--area", error && "abv-field__wrap--error", disabled && "abv-field__wrap--disabled")}>
        {prefix ? <span className="abv-field__affix">{prefix}</span> : null}
        <InputTag id={rid} className="abv-field__input" rows={multiline ? rows : undefined} aria-invalid={error ? true : undefined} {...rest} />
        {suffix ? <span className="abv-field__affix">{suffix}</span> : null}
      </span>
      {error || hint ? <span className={cx("abv-field__hint", error && "abv-field__hint--error")}>{error || hint}</span> : null}
    </label>
  );
}
