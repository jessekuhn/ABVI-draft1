/* @ds-bundle: {"format":4,"namespace":"ABVInnsbruckDesignSystem_9c791c","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Logo","sourcePath":"components/core/Logo.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"ToastStack","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"RadioGroup","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"7514562299f0","components/core/Button.jsx":"247da95cbb89","components/core/Card.jsx":"ab0f74f4e6a0","components/core/Icon.jsx":"b1754ff189d2","components/core/IconButton.jsx":"0bbd1106b4bd","components/core/Logo.jsx":"19d463bb26c7","components/core/Tag.jsx":"b83258a1e4e1","components/feedback/Dialog.jsx":"45ff8aa70581","components/feedback/Toast.jsx":"c789e8b451be","components/feedback/Tooltip.jsx":"be340f0f1f47","components/forms/Checkbox.jsx":"45bd5770a4e6","components/forms/Input.jsx":"5a621fd78fb9","components/forms/Radio.jsx":"0aa21fdb9a13","components/forms/Select.jsx":"eeb4622bb9c2","components/forms/Switch.jsx":"9c193792f9d1","components/navigation/Tabs.jsx":"bbd97a742ada","components/style.js":"d4a3eb57c8f3","ui_kits/website/AboutScreen.jsx":"ed2218c1a32b","ui_kits/website/EventsScreen.jsx":"5d3e0ebfbea1","ui_kits/website/HomeScreen.jsx":"b5e19227b23d","ui_kits/website/MembershipScreen.jsx":"de21c48942ed","ui_kits/website/PartnersScreen.jsx":"20e4ee3273a2","ui_kits/website/Shell.jsx":"58b9d790961a","website/calendar.js":"45775aed2306","website/nav.js":"5cbe0210cc11"},"inlinedExternals":[],"unexposedExports":[{"name":"cx","sourcePath":"components/style.js"},{"name":"injectOnce","sourcePath":"components/style.js"}]} */

(() => {

const __ds_ns = (window.ABVInnsbruckDesignSystem_9c791c = window.ABVInnsbruckDesignSystem_9c791c || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/style.js
try { (() => {
// Tiny helper shared by every ABV component: register a stylesheet once per page.
// Keeps components self-contained (no CSS-in-JS dependency) while still allowing
// real :hover / :focus-visible / :disabled states driven by the brand tokens.
function injectOnce(id, css) {
  if (typeof document === "undefined") return;
  if (document.getElementById(id)) return;
  const el = document.createElement("style");
  el.id = id;
  el.textContent = css;
  document.head.appendChild(el);
}
function cx() {
  return Array.prototype.slice.call(arguments).filter(Boolean).join(" ");
}
Object.assign(__ds_scope, { injectOnce, cx });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/style.js", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Badge({
  tone = "neutral",
  variant = "soft",
  size = "sm",
  className,
  children,
  ...rest
}) {
  __ds_scope.injectOnce("abv-badge", CSS);
  return /*#__PURE__*/React.createElement("span", _extends({
    className: __ds_scope.cx("abv-badge", "abv-badge--" + size, "abv-badge--" + variant + "-" + tone, className)
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Button({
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
  __ds_scope.injectOnce("abv-button", CSS);
  const cls = __ds_scope.cx("abv-btn", "abv-btn--" + variant, "abv-btn--" + size, fullWidth && "abv-btn--full", className);
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, iconLeft ? /*#__PURE__*/React.createElement("span", {
    className: "abv-btn__icon"
  }, iconLeft) : null, /*#__PURE__*/React.createElement("span", null, children), iconRight ? /*#__PURE__*/React.createElement("span", {
    className: "abv-btn__icon"
  }, iconRight) : null);
  if (href) {
    return /*#__PURE__*/React.createElement("a", _extends({
      className: cls,
      href: disabled ? undefined : href,
      "aria-disabled": disabled || undefined
    }, rest), inner);
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: cls,
    disabled: disabled
  }, rest), inner);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Card({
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
  __ds_scope.injectOnce("abv-card", CSS);
  const isDark = variant === "dark" || variant === "deep";
  return /*#__PURE__*/React.createElement("div", _extends({
    className: __ds_scope.cx("abv-card", "abv-card--" + variant, corner && "abv-card--corner", interactive && "abv-card--interactive", isDark && "on-dark", className),
    tabIndex: interactive ? 0 : undefined
  }, rest), media, /*#__PURE__*/React.createElement("div", {
    className: __ds_scope.cx("abv-card__body", padding === "lg" && "abv-card__body--lg", padding === "none" && "abv-card__body--none")
  }, eyebrow ? /*#__PURE__*/React.createElement("p", {
    className: "abv-card__eyebrow"
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("h3", {
    className: "abv-card__title"
  }, title) : null, children), footer ? /*#__PURE__*/React.createElement("div", {
    className: "abv-card__footer"
  }, footer) : null);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.abv-icon{display:inline-block;flex:none;background-color:currentColor;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center;-webkit-mask-size:contain;mask-size:contain;vertical-align:middle}
`;
const CDN = "https://cdn.jsdelivr.net/npm/lucide-static@0.475.0/icons/";
function Icon({
  name,
  size = 20,
  className,
  style,
  ...rest
}) {
  __ds_scope.injectOnce("abv-icon", CSS);
  const url = "url(\"" + CDN + name + ".svg\")";
  return /*#__PURE__*/React.createElement("span", _extends({
    role: "presentation",
    className: __ds_scope.cx("abv-icon", className),
    style: {
      width: size + "px",
      height: size + "px",
      WebkitMaskImage: url,
      maskImage: url,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function IconButton({
  icon,
  label,
  variant = "ghost",
  size = "md",
  round = false,
  className,
  ...rest
}) {
  __ds_scope.injectOnce("abv-iconbutton", CSS);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    className: __ds_scope.cx("abv-iconbtn", "abv-iconbtn--" + variant, "abv-iconbtn--" + size, round && "abv-iconbtn--round", className)
  }, rest), icon);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.abv-logo{display:inline-flex;align-items:center;text-decoration:none;border:0}
.abv-logo img{display:block;width:auto;height:100%}
.abv-logo--link:hover{opacity:.82}
.abv-logo--link{transition:opacity var(--duration-fast) var(--ease-standard)}
`;

// Resolve the asset path relative to the page importing the component.
const FILES = {
  "emblem-dark": "logo-emblem.png",
  "emblem-light": "logo-emblem-white.png",
  "wordmark-dark": "logo-wordmark.png",
  "wordmark-light": "logo-wordmark-white.png"
};
function Logo({
  variant = "emblem",
  tone = "dark",
  height = 72,
  assetBase = "assets",
  href,
  className,
  ...rest
}) {
  __ds_scope.injectOnce("abv-logo", CSS);
  const file = FILES[variant + "-" + tone];
  const img = /*#__PURE__*/React.createElement("img", {
    src: assetBase.replace(/\/$/, "") + "/" + file,
    alt: "Akademischer B\xF6rsenverein Innsbruck",
    style: {
      height: height + "px"
    }
  });
  const cls = __ds_scope.cx("abv-logo", href && "abv-logo--link", className);
  if (href) return /*#__PURE__*/React.createElement("a", _extends({
    className: cls,
    href: href,
    style: {
      height: height + "px"
    }
  }, rest), img);
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls,
    style: {
      height: height + "px"
    }
  }, rest), img);
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.abv-tag{display:inline-flex;align-items:center;gap:var(--space-2);font-family:var(--font-sans);font-size:var(--text-sm);font-weight:var(--weight-semibold);color:var(--text-muted);background:transparent;border:var(--border-hairline) solid var(--border-default);border-radius:var(--radius-pill);padding:5px var(--space-4);cursor:default;transition:var(--transition-color)}
.abv-tag--clickable{cursor:pointer}
.abv-tag--clickable:hover{border-color:var(--border-strong);color:var(--text-heading)}
.abv-tag--selected{background:var(--oxford-blue);border-color:var(--oxford-blue);color:var(--white)}
.abv-tag--selected:hover{background:var(--navy-600);border-color:var(--navy-600);color:var(--white)}
.abv-tag__remove{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border:0;background:none;padding:0;color:inherit;cursor:pointer;opacity:.6;font-size:15px;line-height:1}
.abv-tag__remove:hover{opacity:1}
`;
function Tag({
  selected = false,
  onClick,
  onRemove,
  className,
  children,
  ...rest
}) {
  __ds_scope.injectOnce("abv-tag", CSS);
  const clickable = Boolean(onClick);
  const Comp = clickable ? "button" : "span";
  return /*#__PURE__*/React.createElement(Comp, _extends({
    type: clickable ? "button" : undefined,
    onClick: onClick,
    "aria-pressed": clickable ? selected : undefined,
    className: __ds_scope.cx("abv-tag", clickable && "abv-tag--clickable", selected && "abv-tag--selected", className)
  }, rest), /*#__PURE__*/React.createElement("span", null, children), onRemove ? /*#__PURE__*/React.createElement("span", {
    role: "button",
    tabIndex: 0,
    "aria-label": "Entfernen",
    className: "abv-tag__remove",
    onClick: e => {
      e.stopPropagation();
      onRemove(e);
    }
  }, "\xD7") : null);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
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
function Dialog({
  open = false,
  title,
  eyebrow,
  size = "md",
  onClose,
  footer,
  className,
  children
}) {
  __ds_scope.injectOnce("abv-dialog", CSS);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "abv-dialog__scrim",
    onClick: onClose,
    role: "presentation"
  }, /*#__PURE__*/React.createElement("div", {
    className: __ds_scope.cx("abv-dialog", "abv-dialog--" + size, className),
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "abv-dialog__head"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, eyebrow ? /*#__PURE__*/React.createElement("p", {
    className: "abv-dialog__eyebrow"
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("h2", {
    className: "abv-dialog__title"
  }, title) : null), onClose ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "abv-dialog__close",
    "aria-label": "Schlie\xDFen",
    onClick: onClose
  }, "\xD7") : null), /*#__PURE__*/React.createElement("div", {
    className: "abv-dialog__body"
  }, children), footer ? /*#__PURE__*/React.createElement("div", {
    className: "abv-dialog__foot"
  }, footer) : null));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Toast({
  tone = "neutral",
  title,
  onDismiss,
  className,
  children,
  ...rest
}) {
  __ds_scope.injectOnce("abv-toast", CSS);
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status",
    className: __ds_scope.cx("abv-toast", "abv-toast--" + tone, className)
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "abv-toast__bar"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, title ? /*#__PURE__*/React.createElement("p", {
    className: "abv-toast__title"
  }, title) : null, children ? /*#__PURE__*/React.createElement("p", {
    className: "abv-toast__msg"
  }, children) : null), onDismiss ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "abv-toast__close",
    "aria-label": "Schlie\xDFen",
    onClick: onDismiss
  }, "\xD7") : null);
}
function ToastStack({
  children
}) {
  __ds_scope.injectOnce("abv-toast", CSS);
  return /*#__PURE__*/React.createElement("div", {
    className: "abv-toast-stack"
  }, children);
}
Object.assign(__ds_scope, { Toast, ToastStack });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
const CSS = `
.abv-tip{position:relative;display:inline-flex}
.abv-tip__bubble{position:absolute;z-index:50;background:var(--oxford-blue);color:var(--white);font-family:var(--font-sans);font-size:var(--text-xs);line-height:var(--leading-normal);padding:6px var(--space-3);border-radius:var(--radius-sm);white-space:nowrap;opacity:0;pointer-events:none;transition:opacity var(--duration-fast) var(--ease-standard);box-shadow:var(--shadow-sm)}
.abv-tip:hover .abv-tip__bubble,.abv-tip:focus-within .abv-tip__bubble{opacity:1}
.abv-tip__bubble--top{bottom:calc(100% + 8px);left:50%;transform:translateX(-50%)}
.abv-tip__bubble--bottom{top:calc(100% + 8px);left:50%;transform:translateX(-50%)}
.abv-tip__bubble--left{right:calc(100% + 8px);top:50%;transform:translateY(-50%)}
.abv-tip__bubble--right{left:calc(100% + 8px);top:50%;transform:translateY(-50%)}
`;
function Tooltip({
  content,
  side = "top",
  className,
  children
}) {
  __ds_scope.injectOnce("abv-tooltip", CSS);
  return /*#__PURE__*/React.createElement("span", {
    className: __ds_scope.cx("abv-tip", className),
    tabIndex: 0
  }, children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    className: "abv-tip__bubble abv-tip__bubble--" + side
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.abv-check{display:inline-flex;align-items:flex-start;gap:var(--space-3);font-family:var(--font-sans);font-size:var(--text-sm);line-height:var(--leading-normal);color:var(--text-body);cursor:pointer}
.abv-check--disabled{opacity:.5;cursor:not-allowed}
.abv-check input{position:absolute;opacity:0;width:0;height:0}
.abv-check__box{flex:none;width:20px;height:20px;margin-top:1px;border:var(--border-medium) solid var(--border-default);border-radius:var(--radius-xs);background:var(--surface-card);display:inline-flex;align-items:center;justify-content:center;transition:var(--transition-color)}
.abv-check:hover .abv-check__box{border-color:var(--ink-600)}
.abv-check input:focus-visible + .abv-check__box{outline:2px solid var(--focus-ring);outline-offset:2px}
.abv-check input:checked + .abv-check__box{background:var(--accent);border-color:var(--accent)}
.abv-check__tick{width:11px;height:6px;border-left:2px solid var(--white);border-bottom:2px solid var(--white);transform:rotate(-45deg) translate(1px,-2px);opacity:0;transition:opacity var(--duration-fast) var(--ease-standard)}
.abv-check input:checked + .abv-check__box .abv-check__tick{opacity:1}
.abv-check__text{display:block}
.abv-check__desc{display:block;color:var(--text-subtle);font-size:var(--text-xs);margin-top:2px}
`;
function Checkbox({
  label,
  description,
  className,
  ...rest
}) {
  __ds_scope.injectOnce("abv-checkbox", CSS);
  return /*#__PURE__*/React.createElement("label", {
    className: __ds_scope.cx("abv-check", rest.disabled && "abv-check--disabled", className)
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox"
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "abv-check__box"
  }, /*#__PURE__*/React.createElement("span", {
    className: "abv-check__tick"
  })), /*#__PURE__*/React.createElement("span", {
    className: "abv-check__text"
  }, label, description ? /*#__PURE__*/React.createElement("span", {
    className: "abv-check__desc"
  }, description) : null));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Input({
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
  __ds_scope.injectOnce("abv-input", CSS);
  const rid = id || "abv-in-" + Math.random().toString(36).slice(2, 8);
  const disabled = Boolean(rest.disabled);
  const InputTag = multiline ? "textarea" : "input";
  return /*#__PURE__*/React.createElement("label", {
    className: __ds_scope.cx("abv-field", className),
    htmlFor: rid
  }, label ? /*#__PURE__*/React.createElement("span", {
    className: "abv-field__label"
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    className: "abv-field__req"
  }, "*") : null) : null, /*#__PURE__*/React.createElement("span", {
    className: __ds_scope.cx("abv-field__wrap", "abv-field__wrap--" + size, multiline && "abv-field__wrap--area", error && "abv-field__wrap--error", disabled && "abv-field__wrap--disabled")
  }, prefix ? /*#__PURE__*/React.createElement("span", {
    className: "abv-field__affix"
  }, prefix) : null, /*#__PURE__*/React.createElement(InputTag, _extends({
    id: rid,
    className: "abv-field__input",
    rows: multiline ? rows : undefined,
    "aria-invalid": error ? true : undefined
  }, rest)), suffix ? /*#__PURE__*/React.createElement("span", {
    className: "abv-field__affix"
  }, suffix) : null), error || hint ? /*#__PURE__*/React.createElement("span", {
    className: __ds_scope.cx("abv-field__hint", error && "abv-field__hint--error")
  }, error || hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.abv-radio{display:inline-flex;align-items:flex-start;gap:var(--space-3);font-family:var(--font-sans);font-size:var(--text-sm);line-height:var(--leading-normal);color:var(--text-body);cursor:pointer}
.abv-radio--disabled{opacity:.5;cursor:not-allowed}
.abv-radio input{position:absolute;opacity:0;width:0;height:0}
.abv-radio__dot{flex:none;width:20px;height:20px;margin-top:1px;border:var(--border-medium) solid var(--border-default);border-radius:var(--radius-pill);background:var(--surface-card);display:inline-flex;align-items:center;justify-content:center;transition:var(--transition-color)}
.abv-radio:hover .abv-radio__dot{border-color:var(--ink-600)}
.abv-radio input:focus-visible + .abv-radio__dot{outline:2px solid var(--focus-ring);outline-offset:2px}
.abv-radio input:checked + .abv-radio__dot{border-color:var(--accent)}
.abv-radio__dot::after{content:"";width:10px;height:10px;border-radius:var(--radius-pill);background:var(--accent);transform:scale(0);transition:transform var(--duration-fast) var(--ease-standard)}
.abv-radio input:checked + .abv-radio__dot::after{transform:scale(1)}
.abv-radio__desc{display:block;color:var(--text-subtle);font-size:var(--text-xs);margin-top:2px}
.abv-radiogroup{display:flex;flex-direction:column;gap:var(--space-3)}
.abv-radiogroup--row{flex-direction:row;gap:var(--space-6);flex-wrap:wrap}
.abv-radiogroup__legend{font-size:var(--text-xs);font-weight:var(--weight-semibold);letter-spacing:var(--tracking-caps);text-transform:uppercase;color:var(--text-muted);margin-bottom:var(--space-1)}
`;
function Radio({
  label,
  description,
  className,
  ...rest
}) {
  __ds_scope.injectOnce("abv-radio", CSS);
  return /*#__PURE__*/React.createElement("label", {
    className: __ds_scope.cx("abv-radio", rest.disabled && "abv-radio--disabled", className)
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "radio"
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "abv-radio__dot"
  }), /*#__PURE__*/React.createElement("span", null, label, description ? /*#__PURE__*/React.createElement("span", {
    className: "abv-radio__desc"
  }, description) : null));
}
function RadioGroup({
  legend,
  direction = "column",
  className,
  children
}) {
  __ds_scope.injectOnce("abv-radio", CSS);
  return /*#__PURE__*/React.createElement("div", {
    role: "radiogroup",
    className: __ds_scope.cx("abv-radiogroup", direction === "row" && "abv-radiogroup--row", className)
  }, legend ? /*#__PURE__*/React.createElement("span", {
    className: "abv-radiogroup__legend"
  }, legend) : null, children);
}
Object.assign(__ds_scope, { Radio, RadioGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Select({
  label,
  hint,
  options = [],
  size = "md",
  placeholder,
  id,
  className,
  ...rest
}) {
  __ds_scope.injectOnce("abv-select", CSS);
  const rid = id || "abv-sel-" + Math.random().toString(36).slice(2, 8);
  return /*#__PURE__*/React.createElement("label", {
    className: __ds_scope.cx("abv-select", className),
    htmlFor: rid
  }, label ? /*#__PURE__*/React.createElement("span", {
    className: "abv-select__label"
  }, label) : null, /*#__PURE__*/React.createElement("span", {
    className: __ds_scope.cx("abv-select__wrap", "abv-select__wrap--" + size, rest.disabled && "abv-select__wrap--disabled")
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: rid,
    className: "abv-select__el"
  }, rest), placeholder ? /*#__PURE__*/React.createElement("option", {
    value: ""
  }, placeholder) : null, options.map(o => {
    const value = typeof o === "string" ? o : o.value;
    const text = typeof o === "string" ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: value,
      value: value
    }, text);
  })), /*#__PURE__*/React.createElement("span", {
    className: "abv-select__chev"
  })), hint ? /*#__PURE__*/React.createElement("span", {
    className: "abv-select__hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.abv-switch{display:inline-flex;align-items:center;gap:var(--space-3);font-family:var(--font-sans);font-size:var(--text-sm);color:var(--text-body);cursor:pointer}
.abv-switch--disabled{opacity:.5;cursor:not-allowed}
.abv-switch input{position:absolute;opacity:0;width:0;height:0}
.abv-switch__track{flex:none;width:44px;height:24px;border-radius:var(--radius-pill);background:var(--neutral-300);position:relative;transition:background-color var(--duration-base) var(--ease-standard)}
.abv-switch__knob{position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:var(--radius-pill);background:var(--white);box-shadow:var(--shadow-sm);transition:transform var(--duration-base) var(--ease-standard)}
.abv-switch input:checked + .abv-switch__track{background:var(--accent)}
.abv-switch input:checked + .abv-switch__track .abv-switch__knob{transform:translateX(20px)}
.abv-switch input:focus-visible + .abv-switch__track{outline:2px solid var(--focus-ring);outline-offset:2px}
`;
function Switch({
  label,
  className,
  ...rest
}) {
  __ds_scope.injectOnce("abv-switch", CSS);
  return /*#__PURE__*/React.createElement("label", {
    className: __ds_scope.cx("abv-switch", rest.disabled && "abv-switch--disabled", className)
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch"
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "abv-switch__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "abv-switch__knob"
  })), label ? /*#__PURE__*/React.createElement("span", null, label) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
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
function Tabs({
  items = [],
  value,
  onChange,
  variant = "underline",
  className
}) {
  __ds_scope.injectOnce("abv-tabs", CSS);
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    className: __ds_scope.cx("abv-tabs", variant === "pill" && "abv-tabs--pill", className)
  }, items.map(it => {
    const id = typeof it === "string" ? it : it.value;
    const label = typeof it === "string" ? it : it.label;
    const count = typeof it === "string" ? undefined : it.count;
    return /*#__PURE__*/React.createElement("button", {
      key: id,
      type: "button",
      role: "tab",
      "aria-selected": value === id,
      className: "abv-tabs__tab",
      onClick: () => onChange && onChange(id)
    }, label, count !== undefined ? /*#__PURE__*/React.createElement("span", {
      className: "abv-tabs__count"
    }, count) : null);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/AboutScreen.jsx
try { (() => {
const {
  Card,
  Badge,
  Tabs,
  Button,
  Icon
} = window.ABVInnsbruckDesignSystem_9c791c;
const TEAMS = ["Team Events", "Team Trading", "Team Private Finance", "Team Legal", "Team Marketing", "Team Partner"];
function AboutScreen() {
  const [tab, setTab] = React.useState("verein");
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--space-16) var(--space-6) var(--space-24)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "abv-eyebrow"
  }, "\xDCber uns"), /*#__PURE__*/React.createElement("hr", {
    className: "abv-rule",
    style: {
      margin: "var(--space-3) 0 var(--space-6)"
    }
  }), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--text-4xl)",
      maxWidth: "20ch"
    }
  }, "Der Verein"), /*#__PURE__*/React.createElement(Tabs, {
    value: tab,
    onChange: setTab,
    items: [{
      value: "verein",
      label: "Der Verein"
    }, {
      value: "vorstand",
      label: "Vorstand"
    }, {
      value: "beirat",
      label: "Beirat"
    }]
  }), tab === "verein" ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.05fr .95fr",
      gap: "var(--space-16)",
      marginTop: "var(--space-10)",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--text-md)"
    }
  }, "Als Verein haben wir es uns zum Ziel gesetzt, die Allgemeinheit im Bereich des Wertpapier-, Banken- und B\xF6rsenwesens zu bilden und aufzukl\xE4ren. Dies m\xF6chten wir durch ein vielf\xE4ltiges Angebot an Fachvortr\xE4gen und Exkursionen erreichen."), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-muted)"
    }
  }, "Studierende der Universit\xE4t Innsbruck haben im Wintersemester 2019/2020 die Gr\xFCndung des Akademischen B\xF6rsenvereins Innsbruck vorbereitet. Am 6. M\xE4rz 2020 fand die offizielle Gr\xFCndungsversammlung statt, womit der Verein final ins Leben gerufen wurde. Der Verein ist an der Universit\xE4t Innsbruck, Institut f\xFCr Banken und Finanzen, angesiedelt."), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-muted)"
    }
  }, "Unsere Mitglieder haben durch die Mitarbeit im Verein die M\xF6glichkeit, neue praktische Kompetenzen zu erlangen und durch die Schnittstelle zwischen Theorie und Praxis zu profitieren."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-2)",
      marginTop: "var(--space-6)"
    }
  }, TEAMS.map(t => /*#__PURE__*/React.createElement(Badge, {
    key: t,
    tone: "neutral",
    variant: "outline",
    size: "md"
  }, t)))), /*#__PURE__*/React.createElement(ImagePlaceholder, {
    height: 380,
    label: "Vereinsfoto",
    tone: "tan",
    corner: true
  })) : /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-10)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-muted)",
      maxWidth: "62ch"
    }
  }, "Die aktuellen Namen und Fotos des ", tab === "vorstand" ? "Vorstands" : "Beirats", " liegen dem Design-System nicht bei. Die Karten zeigen die Struktur der Seite; Inhalte werden aus dem Vereinsverzeichnis eingesetzt."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: "var(--space-6)",
      marginTop: "var(--space-6)"
    }
  }, [0, 1, 2, 3, 4, 5, 6, 7].map(i => /*#__PURE__*/React.createElement(Card, {
    key: i,
    padding: "none",
    media: /*#__PURE__*/React.createElement(ImagePlaceholder, {
      height: 200,
      label: "Portr\xE4t"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "abv-eyebrow",
    style: {
      margin: "0 0 4px"
    }
  }, tab === "vorstand" ? "Vorstand" : "Beirat"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontWeight: "var(--weight-semibold)",
      color: "var(--text-heading)"
    }
  }, "Name"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "2px 0 0",
      fontSize: "var(--text-xs)",
      color: "var(--text-subtle)"
    }
  }, "Ressort"))))))));
}
Object.assign(window, {
  AboutScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/AboutScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/EventsScreen.jsx
try { (() => {
const {
  Button,
  Card,
  Badge,
  Tag,
  Tabs,
  Icon,
  Input,
  Dialog,
  Toast,
  ToastStack,
  Switch,
  Tooltip
} = window.ABVInnsbruckDesignSystem_9c791c;
const EVENTS = [{
  id: "e1",
  cat: "Fortbildung",
  title: "Börsenführerschein – Vortrag 4",
  when: "26.11., 18:30 – 21:00",
  where: "SoWi – Seminarraum 4",
  members: true,
  open: true,
  body: "Auch dieses Semester bietet der ABVI allen Mitgliedern die Möglichkeit den Börsenführerschein zu absolvieren. Dieser Kurs wird in Zusammenarbeit mit dem Dachverband BHI angeboten."
}, {
  id: "e2",
  cat: "Fachvortrag",
  title: "Live Q&A mit CIL",
  when: "20.11., 18:00",
  where: "Online via Microsoft Teams",
  members: true,
  open: true,
  body: "In dieser Session von CIL Management and Consultants erwarten euch spannende Einblicke in die Welt des Mergers & Acquisitions."
}, {
  id: "e3",
  cat: "Get-Together",
  title: "Get-Together",
  when: "12.11., 20:00",
  where: "Pfiff-Bar",
  members: false,
  open: true,
  body: "Reguläres Get-Together des ABVI."
}, {
  id: "e4",
  cat: "Fachvortrag",
  title: "The anatomy of the low-risk anomaly",
  when: "13.12., 18:30",
  where: "SoWi, Hörsaal 1",
  members: true,
  open: false,
  body: "Wir freuen uns BSc, MSc Felix Kunz, vom Institut für Banken und Finanzen der Universität Innsbruck, wieder als Vortragenden bei uns begrüßen zu können."
}, {
  id: "e5",
  cat: "Exkursion",
  title: "Exkursion: „Klang der Kapitalmärkte“",
  when: "25.05., 20:00",
  where: "Haus der Musik",
  members: true,
  open: true,
  body: "Der ABVI lädt seine Mitglieder auf einen Konzertbesuch im Haus der Musik ein. Dresscode: Elegant."
}, {
  id: "e6",
  cat: "Get-Together",
  title: "Christkindlmarkt",
  when: "13.12., 18:30",
  where: "Christkindlmarkt Altstadt",
  members: false,
  open: true,
  body: "Liebe Mitglieder, wir freuen uns am Christkindlmarkt in der Altstadt mit euch die bevorstehenden Weihnachtsferien einzuläuten!"
}];
const FILTERS = ["Alle", "Fachvortrag", "Fortbildung", "Get-Together", "Exkursion"];
function EventsScreen() {
  const [tab, setTab] = React.useState("next");
  const [filter, setFilter] = React.useState("Alle");
  const [membersOnly, setMembersOnly] = React.useState(false);
  const [active, setActive] = React.useState(null);
  const [toast, setToast] = React.useState(null);
  const list = EVENTS.filter(e => (filter === "Alle" || e.cat === filter) && (!membersOnly || e.members));
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    className: "on-dark",
    style: {
      position: "relative",
      background: "var(--navy-600)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "var(--scrim-bottom)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--space-24) var(--space-6) var(--space-16)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "abv-eyebrow",
    style: {
      color: "var(--tan)"
    }
  }, "Veranstaltungen"), /*#__PURE__*/React.createElement("h1", {
    style: {
      color: "var(--white)",
      fontSize: "var(--text-4xl)",
      margin: "var(--space-4) 0 var(--space-4)"
    }
  }, "Events"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--white)",
      fontSize: "var(--text-lg)",
      maxWidth: "40ch",
      margin: 0
    }
  }, "Unsere Fachvortr\xE4ge, Exkursionen, Trading Competition, B\xF6rsenf\xFChrerschein-Seminare und Stammtischtreffen."))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--space-12) var(--space-6) var(--space-24)"
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    value: tab,
    onChange: setTab,
    items: [{
      value: "next",
      label: "Bevorstehende Events",
      count: list.length
    }, {
      value: "past",
      label: "Vergangene Events",
      count: 64
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      margin: "var(--space-6) 0 var(--space-8)",
      flexWrap: "wrap"
    }
  }, FILTERS.map(f => /*#__PURE__*/React.createElement(Tag, {
    key: f,
    selected: filter === f,
    onClick: () => setFilter(f)
  }, f)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement(Switch, {
    label: "Nur Mitglieder-Events",
    checked: membersOnly,
    onChange: e => setMembersOnly(e.target.checked)
  }), /*#__PURE__*/React.createElement(Tooltip, {
    content: "Kalender abonnieren (ICS)",
    side: "left"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "calendar-plus",
      size: 16
    })
  }, "Kalender")))), tab === "next" ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,minmax(0,1fr))",
      gap: "var(--space-6)"
    }
  }, list.map(e => /*#__PURE__*/React.createElement(Card, {
    key: e.id,
    interactive: true,
    eyebrow: e.cat,
    title: e.title,
    onClick: () => setActive(e),
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, e.members ? /*#__PURE__*/React.createElement(Badge, {
      tone: "attention"
    }, "Nur f\xFCr Mitglieder") : /*#__PURE__*/React.createElement(Badge, {
      tone: "neutral"
    }, "Offen f\xFCr alle"), e.open ? /*#__PURE__*/React.createElement(Badge, {
      tone: "positive",
      variant: "outline"
    }, "Anmeldung offen") : /*#__PURE__*/React.createElement(Badge, {
      tone: "critical",
      variant: "soft"
    }, "Ausgebucht"))
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 8,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "calendar-days",
    size: 16
  }), e.when), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 8,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 16
  }), e.where))))) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "abv-eyebrow",
    style: {
      marginBottom: "var(--space-4)"
    }
  }, "Events 2024"), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--border-subtle)"
    }
  }, EVENTS.map(e => /*#__PURE__*/React.createElement("div", {
    key: e.id,
    style: {
      display: "grid",
      gridTemplateColumns: "160px 1fr auto",
      gap: "var(--space-6)",
      alignItems: "center",
      padding: "var(--space-4) 0",
      borderBottom: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-sm)",
      color: "var(--text-subtle)",
      fontVariantNumeric: "tabular-nums"
    }
  }, e.when), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: "var(--weight-semibold)",
      color: "var(--text-heading)"
    }
  }, e.title), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral",
    variant: "outline"
  }, e.cat)))))), /*#__PURE__*/React.createElement(Dialog, {
    open: Boolean(active),
    eyebrow: active ? active.cat : "",
    title: active ? active.title : "",
    onClose: () => setActive(null),
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      onClick: () => setActive(null)
    }, "Schlie\xDFen"), /*#__PURE__*/React.createElement(Button, {
      disabled: active ? !active.open : false,
      onClick: () => {
        setActive(null);
        setToast("Anmeldung erhalten");
      }
    }, active && active.open ? "Anmelden" : "Ausgebucht"))
  }, active ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-6)",
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)",
      marginBottom: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 8,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "calendar-days",
    size: 16
  }), active.when), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 8,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 16
  }), active.where)), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0
    }
  }, active.body)) : null), toast ? /*#__PURE__*/React.createElement(ToastStack, null, /*#__PURE__*/React.createElement(Toast, {
    tone: "positive",
    title: toast,
    onDismiss: () => setToast(null)
  }, "Du bekommst die Best\xE4tigung per E-Mail.")) : null);
}
Object.assign(window, {
  EventsScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/EventsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeScreen.jsx
try { (() => {
const {
  Button,
  Card,
  Badge,
  Icon,
  Logo
} = window.ABVInnsbruckDesignSystem_9c791c;
const STATS = [{
  value: "215",
  label: "Mitglieder"
}, {
  value: "8",
  label: "Vorstände, die euch immer behilflich sind"
}, {
  value: "6",
  label: "Teams, die aktiv das Vereinsleben gestalten"
}];
const FORMATS = [{
  icon: "presentation",
  title: "Vorträge",
  body: "Bei den Vorträgen geht es darum, „First hand-knowledge“ von Expert/innen zu erlangen. Vor allem in Zusammenarbeit mit der Universität Innsbruck, aber auch autonom und mit unserem Partner, der Volksbank Tirol."
}, {
  icon: "users",
  title: "Get-Togethers",
  body: "Die Get-Togethers sind dazu da, euch die Möglichkeit zu geben, mit Gleichgesinnten zusammenzukommen. Egal ob beim Stammtisch, bei Ausflügen oder bei Lauftreffs."
}, {
  icon: "graduation-cap",
  title: "Fortbildung",
  body: "Mit dem Börsenführerschein lernst du die grundlegenden Elemente des Investierens kennen. Die Trading Competition stellt das erlernte Wissen dann im fiktiven Umfeld auf die Probe."
}];
function HomeScreen({
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    className: "on-dark",
    style: {
      background: "var(--oxford-blue)",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--space-24) var(--space-6)",
      display: "grid",
      gridTemplateColumns: "1.15fr .85fr",
      gap: "var(--space-16)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "abv-eyebrow",
    style: {
      color: "var(--tan)"
    }
  }, "Willkommen beim"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--text-5xl)",
      letterSpacing: "var(--tracking-tight)",
      margin: "var(--space-4) 0 var(--space-6)",
      color: "var(--white)",
      maxWidth: "20ch"
    }
  }, "Akademischen B\xF6rsenverein Innsbruck"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--text-md)",
      color: "var(--text-inverse-muted)",
      maxWidth: "52ch"
    }
  }, "Ein studentischer Verein f\xFCr den interdisziplin\xE4ren Austausch rund um die Themen B\xF6rse, Finanzen und Wirtschaft."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-3)",
      marginTop: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    size: "lg",
    onClick: () => onNavigate("join")
  }, "Mitglied werden"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "lg",
    style: {
      color: "var(--tan)"
    },
    onClick: () => onNavigate("about")
  }, "Vorstand werden"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "emblem",
    tone: "light",
    height: 300,
    assetBase: "../../assets"
  })))), /*#__PURE__*/React.createElement(Section, {
    eyebrow: "Willkommen",
    title: "beim Akademischen B\xF6rsenverein Innsbruck"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.1fr .9fr",
      gap: "var(--space-16)",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--text-md)",
      maxWidth: "58ch"
    }
  }, "Der Akademische B\xF6rsenverein Innsbruck ist ein studentischer Verein f\xFCr den interdisziplin\xE4ren Austausch rund um die Themen ", /*#__PURE__*/React.createElement("strong", null, "B\xF6rse, Finanzen und Wirtschaft"), ". Wir verfolgen das Ziel, unsere Mitglieder im Bereich des Wertpapier-, Banken- und B\xF6rsenwesens zu bilden und aufzukl\xE4ren. Dar\xFCber hinaus m\xF6chten wir Kenntnisse im Bereich der Finanz- und Kapitalm\xE4rkte steigern. Dies m\xF6chten wir durch ein vielf\xE4ltiges Angebot an ", /*#__PURE__*/React.createElement("strong", null, "Events und Fachvortr\xE4ge"), ", inklusive Vernetzungen mit der Praxis, erreichen."), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: "58ch",
      color: "var(--text-muted)"
    }
  }, "Tief verwurzelt mit der ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "var(--text-body)"
    }
  }, "Universit\xE4t Innsbruck"), ", stehen wir allen Studierenden offen, die unser Interesse teilen: Unser Verein eint die verschiedensten Fachrichtungen im gemeinsamen Interesse an finanzwirtschaftlichen Themen \u2013 diese Vielfalt sehen wir als eine unserer St\xE4rken."), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 16
    }),
    onClick: () => onNavigate("about")
  }, "Unsere \xDCberzeugungen")), /*#__PURE__*/React.createElement(ImagePlaceholder, {
    height: 340,
    label: "Gruppenfoto",
    corner: true
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--cultured)",
      padding: "var(--space-16) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-6)",
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: "var(--space-8)"
    }
  }, STATS.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.label
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-5xl)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--brown)",
      letterSpacing: "var(--tracking-tight)",
      lineHeight: 1
    }
  }, s.value), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "var(--space-3) 0 0",
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)",
      maxWidth: "24ch"
    }
  }, s.label))))), /*#__PURE__*/React.createElement(Section, {
    eyebrow: "Events",
    title: "Unsere Veranstaltungen",
    lead: "Es soll uns nicht langweilig werden beim B\xF6rsenverein. Darum ist unser Team Events st\xE4ndig daran bestrebt, frischen Wind in die Bude zu bringen."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: "var(--space-6)",
      marginTop: "var(--space-10)"
    }
  }, FORMATS.map(f => /*#__PURE__*/React.createElement(Card, {
    key: f.title,
    title: f.title
  }, /*#__PURE__*/React.createElement(Icon, {
    name: f.icon,
    size: 28,
    style: {
      color: "var(--brown)",
      marginBottom: "var(--space-4)"
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)"
    }
  }, f.body)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    onClick: () => onNavigate("events"),
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 16
    })
  }, "Zu unseren Events"))), /*#__PURE__*/React.createElement(Section, {
    eyebrow: "Netzwerk",
    title: "Unsere Partner",
    background: "var(--surface-page)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(5,1fr)",
      gap: "var(--space-4)",
      marginTop: "var(--space-8)"
    }
  }, ["BAFIT", "BVH e.V.", "Volksbank Tirol", "Finanzfluss", "TES"].map(p => /*#__PURE__*/React.createElement("div", {
    key: p,
    style: {
      height: 96,
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-md)",
      display: "grid",
      placeItems: "center",
      fontSize: "var(--text-xs)",
      letterSpacing: "var(--tracking-caps)",
      textTransform: "uppercase",
      color: "var(--ink-500)"
    }
  }, p))), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: "var(--space-4)",
      fontSize: "var(--text-xs)",
      color: "var(--text-subtle)"
    }
  }, "Partnerlogos geh\xF6ren Dritten und liegen dem Design-System nicht bei \u2014 hier stehen Platzhalter.")), /*#__PURE__*/React.createElement("section", {
    className: "on-dark",
    style: {
      background: "var(--gunmetal)",
      padding: "var(--space-20) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-6)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "abv-eyebrow",
    style: {
      color: "var(--tan)"
    }
  }, "Mitgliedschaft"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "var(--space-3) 0 0",
      color: "var(--white)",
      fontSize: "var(--text-3xl)"
    }
  }, "Bist du interessiert?")), /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    size: "lg",
    onClick: () => onNavigate("join")
  }, "Werde Mitglied"))));
}
Object.assign(window, {
  HomeScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/MembershipScreen.jsx
try { (() => {
const {
  Button,
  Card,
  Badge,
  Input,
  Select,
  Checkbox,
  Radio,
  RadioGroup,
  Icon,
  Toast,
  ToastStack
} = window.ABVInnsbruckDesignSystem_9c791c;
const BENEFITS = ["Zugang zu allen Fachvorträgen und internen Events", "Börsenführerschein in Zusammenarbeit mit dem Dachverband BVH e.V.", "Teilnahme an der Trading Competition und How To Pitch", "Zeitschriften und Netzwerk mit der Praxis"];
function MembershipScreen() {
  const [sent, setSent] = React.useState(false);
  const [consent, setConsent] = React.useState(false);
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--space-16) var(--space-6) var(--space-24)",
      display: "grid",
      gridTemplateColumns: ".95fr 1.05fr",
      gap: "var(--space-16)",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "abv-eyebrow"
  }, "Mitgliedschaft"), /*#__PURE__*/React.createElement("hr", {
    className: "abv-rule",
    style: {
      margin: "var(--space-3) 0 var(--space-6)"
    }
  }), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--text-4xl)",
      maxWidth: "18ch"
    }
  }, "Mitglied werden"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--text-md)",
      color: "var(--text-muted)",
      maxWidth: "46ch"
    }
  }, "Unser Verein eint die verschiedensten Fachrichtungen im gemeinsamen Interesse an finanzwirtschaftlichen Themen \u2013 diese Vielfalt sehen wir als eine unserer St\xE4rken."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      marginTop: "var(--space-8)"
    }
  }, BENEFITS.map(b => /*#__PURE__*/React.createElement("div", {
    key: b,
    style: {
      display: "flex",
      gap: "var(--space-3)",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 18,
    style: {
      color: "var(--russian-green)",
      marginTop: 3
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-sm)"
    }
  }, b)))), /*#__PURE__*/React.createElement(Card, {
    variant: "muted",
    style: {
      marginTop: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)",
      lineHeight: 1.7
    }
  }, /*#__PURE__*/React.createElement("strong", null, "Haftungsausschluss"), " Jegliche Informationen auf dieser Webseite sind keine Empfehlungen, sie dienen ausschlie\xDFlich zu Bildungszwecken. Der ABVI macht keine Anlageberatung."))), /*#__PURE__*/React.createElement(Card, {
    padding: "lg",
    corner: true
  }, /*#__PURE__*/React.createElement("p", {
    className: "abv-eyebrow"
  }, "Antrag"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--text-xl)",
      margin: "var(--space-2) 0 var(--space-6)"
    }
  }, "Deine Angaben"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Vorname",
    required: true,
    placeholder: "Vorname"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Nachname",
    required: true,
    placeholder: "Nachname"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "E-Mail Adresse",
    required: true,
    type: "email",
    placeholder: "name@student.uibk.ac.at",
    className: "span2"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Matrikelnummer",
    placeholder: "12345678"
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Studienrichtung",
    placeholder: "Bitte w\xE4hlen",
    options: ["Wirtschaftswissenschaften", "Rechtswissenschaften", "Technik", "Geisteswissenschaften", "Andere"]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(RadioGroup, {
    legend: "Wie hast du von uns erfahren?",
    direction: "row"
  }, /*#__PURE__*/React.createElement(Radio, {
    name: "src",
    value: "uni",
    label: "Universit\xE4t",
    defaultChecked: true
  }), /*#__PURE__*/React.createElement(Radio, {
    name: "src",
    value: "social",
    label: "Social Media"
  }), /*#__PURE__*/React.createElement(Radio, {
    name: "src",
    value: "friends",
    label: "Freunde"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      marginTop: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Checkbox, {
    label: "Newsletter abonnieren",
    description: "Ein bis zwei Mal monatlich. Abmeldung jederzeit m\xF6glich."
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Ich erkl\xE4re mich mit der Speicherung und Verarbeitung meiner Daten gem\xE4\xDF der Datenschutzerkl\xE4rung einverstanden.",
    checked: consent,
    onChange: e => setConsent(e.target.checked)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-4)",
      marginTop: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    disabled: !consent,
    onClick: () => setSent(true)
  }, "Antrag senden"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-subtle)"
    }
  }, "Mitgliedsbeitrag: siehe Statuten")))), sent ? /*#__PURE__*/React.createElement(ToastStack, null, /*#__PURE__*/React.createElement(Toast, {
    tone: "positive",
    title: "Antrag erhalten",
    onDismiss: () => setSent(false)
  }, "Wir melden uns per E-Mail bei dir.")) : null);
}
Object.assign(window, {
  MembershipScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/MembershipScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/PartnersScreen.jsx
try { (() => {
const {
  Card,
  Badge,
  Button,
  Icon
} = window.ABVInnsbruckDesignSystem_9c791c;
const PARTNERS = [{
  name: "BAFIT",
  note: "Netzwerk für Banking, Accounting, Auditing, Finance & IT der Universität Innsbruck"
}, {
  name: "BVH e.V.",
  note: "Bundesverband der Börsenvereine an Deutschen Hochschulen — unser Dachverband"
}, {
  name: "Volksbank Tirol",
  note: "Partner für Fachvorträge und das Anlageforum"
}, {
  name: "Finanzfluss",
  note: "Medienpartner"
}, {
  name: "TES",
  note: "Partner"
}];
const EVENT_PARTNERS = ["Bendura Bank", "KPMG", "Deloitte", "Union Investment", "CIL Management Consultants"];
function PartnersScreen() {
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--space-16) var(--space-6) var(--space-24)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "abv-eyebrow"
  }, "Netzwerk"), /*#__PURE__*/React.createElement("hr", {
    className: "abv-rule",
    style: {
      margin: "var(--space-3) 0 var(--space-6)"
    }
  }), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--text-4xl)",
      maxWidth: "22ch"
    }
  }, "Netzwerk & Partner"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--text-md)",
      color: "var(--text-muted)",
      maxWidth: "60ch"
    }
  }, "Vernetzung mit der Praxis ist Teil unseres Vereinsziels: Vortr\xE4ge, Exkursionen und exklusive Einladungen entstehen gemeinsam mit unseren Partnern."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,minmax(0,1fr))",
      gap: "var(--space-6)",
      marginTop: "var(--space-10)"
    }
  }, PARTNERS.map(p => /*#__PURE__*/React.createElement(Card, {
    key: p.name,
    title: p.name,
    media: /*#__PURE__*/React.createElement("div", {
      style: {
        height: 120,
        background: "var(--cultured)",
        display: "grid",
        placeItems: "center",
        fontSize: "var(--text-xs)",
        letterSpacing: "var(--tracking-caps)",
        textTransform: "uppercase",
        color: "var(--ink-500)"
      }
    }, "Logo Platzhalter")
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)"
    }
  }, p.note)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-16)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "abv-eyebrow"
  }, "Event Partner"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-3)",
      marginTop: "var(--space-4)"
    }
  }, EVENT_PARTNERS.map(e => /*#__PURE__*/React.createElement(Badge, {
    key: e,
    tone: "neutral",
    variant: "outline",
    size: "md"
  }, e))), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: "var(--space-6)",
      fontSize: "var(--text-xs)",
      color: "var(--text-subtle)",
      maxWidth: "64ch"
    }
  }, "Partner- und Eventpartner-Logos sind Eigentum Dritter und im Design-System nicht enthalten. In Layouts stehen Platzhalter, bis die Originaldateien vorliegen.")), /*#__PURE__*/React.createElement(Card, {
    variant: "deep",
    corner: true,
    padding: "lg",
    style: {
      marginTop: "var(--space-16)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "abv-eyebrow",
    style: {
      color: "var(--tan)"
    }
  }, "Kooperation"), /*#__PURE__*/React.createElement("h2", {
    style: {
      color: "var(--white)",
      fontSize: "var(--text-2xl)",
      margin: "var(--space-2) 0 0"
    }
  }, "Partner werden")), /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 16
    })
  }, "Kontakt aufnehmen"))));
}
Object.assign(window, {
  PartnersScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/PartnersScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Shell.jsx
try { (() => {
const NS = window.ABVInnsbruckDesignSystem_9c791c;
const {
  Logo,
  Icon,
  Button,
  IconButton
} = NS;
const NAV = [{
  label: "Home",
  key: "home"
}, {
  label: "Über uns",
  key: "about",
  children: ["Der Verein", "Vorstand", "Beirat"]
}, {
  label: "Events",
  key: "events",
  children: ["Veranstaltungen", "Börsenführerschein", "How To Pitch", "Trading Competition"]
}, {
  label: "Netzwerk & Partner",
  key: "partners"
}, {
  label: "Mitgliedschaft",
  key: "join",
  children: ["Informationen", "Mitglied werden", "Zeitschriften"]
}];
function SiteHeader({
  route,
  onNavigate
}) {
  const [open, setOpen] = React.useState(null);
  return /*#__PURE__*/React.createElement("header", {
    className: "on-dark",
    style: {
      background: "var(--oxford-blue)",
      position: "sticky",
      top: 0,
      zIndex: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-6)",
      height: 84,
      display: "flex",
      alignItems: "center",
      gap: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "wordmark",
    tone: "light",
    height: 40,
    assetBase: "../../assets",
    onClick: () => onNavigate("home"),
    style: {
      cursor: "pointer"
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: "var(--space-6)",
      marginLeft: "auto"
    }
  }, NAV.map(item => /*#__PURE__*/React.createElement("div", {
    key: item.key,
    style: {
      position: "relative"
    },
    onMouseEnter: () => setOpen(item.key),
    onMouseLeave: () => setOpen(null)
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate(item.key),
    style: {
      background: "none",
      border: 0,
      cursor: "pointer",
      font: "inherit",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)",
      letterSpacing: "var(--tracking-wide)",
      color: route === item.key ? "var(--tan)" : "rgba(255,255,255,.86)",
      padding: "8px 0",
      display: "flex",
      alignItems: "center",
      gap: 6
    }
  }, item.label, item.children ? /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 14
  }) : null), item.children && open === item.key ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "100%",
      left: -12,
      background: "var(--white)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-sm)",
      boxShadow: "var(--shadow-raised)",
      padding: "var(--space-2)",
      minWidth: 210
    }
  }, item.children.map(c => /*#__PURE__*/React.createElement("button", {
    key: c,
    type: "button",
    onClick: () => onNavigate(item.key),
    style: {
      display: "block",
      width: "100%",
      textAlign: "left",
      background: "none",
      border: 0,
      cursor: "pointer",
      font: "inherit",
      fontSize: "var(--text-sm)",
      color: "var(--text-body)",
      padding: "8px var(--space-3)",
      borderRadius: "var(--radius-xs)"
    }
  }, c))) : null))), /*#__PURE__*/React.createElement(IconButton, {
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 18
    }),
    label: "Suche",
    variant: "ghost"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    size: "sm",
    onClick: () => onNavigate("join")
  }, "Mitglied werden")));
}
function SiteFooter({
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("footer", {
    className: "on-dark",
    style: {
      background: "var(--gunmetal)",
      paddingTop: "var(--space-16)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.2fr 1fr 1fr",
      gap: "var(--space-12)",
      paddingBottom: "var(--space-12)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Logo, {
    variant: "emblem",
    tone: "light",
    height: 130,
    assetBase: "../../assets"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "abv-eyebrow",
    style: {
      color: "var(--tan)",
      marginBottom: "var(--space-4)"
    }
  }, "Kontakt"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--text-sm)",
      color: "var(--white)",
      lineHeight: 1.8,
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("strong", null, "Akademischer B\xF6rsenverein Innsbruck"), /*#__PURE__*/React.createElement("br", null), "c/o: Institut f\xFCr Banken und Finanzen", /*#__PURE__*/React.createElement("br", null), "Universit\xE4tsstra\xDFe 15", /*#__PURE__*/React.createElement("br", null), "A-6020 Innsbruck"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--text-sm)",
      marginTop: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--tan)"
    }
  }, "info@boersenverein.at"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "abv-eyebrow",
    style: {
      color: "var(--tan)",
      marginBottom: "var(--space-4)"
    }
  }, "Verein"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)",
      fontSize: "var(--text-sm)"
    }
  }, ["Mitglied werden", "Statuten", "Newsletter", "Datenschutz", "Impressum"].map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate("join");
    },
    style: {
      color: "rgba(255,255,255,.86)",
      textDecoration: "none"
    }
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-2)",
      marginTop: "var(--space-5)"
    }
  }, [["facebook", "Facebook"], ["instagram", "Instagram"], ["linkedin", "LinkedIn"]].map(([i, l]) => /*#__PURE__*/React.createElement(IconButton, {
    key: i,
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: i,
      size: 18
    }),
    label: l,
    variant: "outline",
    round: true
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--border-inverse)",
      padding: "var(--space-6) 0",
      display: "flex",
      justifyContent: "space-between",
      gap: "var(--space-6)",
      fontSize: "var(--text-xs)",
      color: "var(--text-inverse-muted)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "Copyright 2021-2026 \xA9 Akademischer B\xF6rsenverein Innsbruck"), /*#__PURE__*/React.createElement("span", null, "Jegliche Informationen dienen ausschlie\xDFlich zu Bildungszwecken."))));
}
function Section({
  eyebrow,
  title,
  lead,
  children,
  background = "var(--surface-page)",
  wide = false
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background,
      padding: "var(--space-24) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: wide ? "none" : "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-6)"
    }
  }, eyebrow ? /*#__PURE__*/React.createElement("p", {
    className: "abv-eyebrow"
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("hr", {
    className: "abv-rule",
    style: {
      margin: "var(--space-3) 0 var(--space-6)"
    }
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--text-3xl)",
      maxWidth: "24ch"
    }
  }, title)) : null, lead ? /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: "62ch",
      fontSize: "var(--text-md)",
      color: "var(--text-muted)"
    }
  }, lead) : null, children));
}

// Stand-in for photography. The brand material contains no imagery, so every
// image slot is marked rather than filled with something off-brand.
function ImagePlaceholder({
  height = 320,
  label = "Bildplatz",
  tone = "muted",
  corner = false
}) {
  const bg = tone === "tan" ? "var(--tan)" : tone === "navy" ? "var(--navy-100)" : "var(--cultured)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height,
      background: bg,
      display: "grid",
      placeItems: "center",
      borderRadius: corner ? "var(--radius-md) var(--radius-panel) var(--radius-md) var(--radius-md)" : "var(--radius-md)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-xs)",
      letterSpacing: "var(--tracking-caps)",
      textTransform: "uppercase",
      color: "var(--ink-500)"
    }
  }, label));
}
Object.assign(window, {
  SiteHeader,
  SiteFooter,
  Section,
  ImagePlaceholder,
  NAV
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Shell.jsx", error: String((e && e.message) || e) }); }

// website/calendar.js
try { (() => {
/* Liest den öffentlichen ICS-Kalender aus Webling und rendert die nächsten Termine.
   Läuft nur, wenn Webling CORS erlaubt (Access-Control-Allow-Origin). Sonst bleibt
   der statische Hinweis mit Abo-Link und Portal-Button stehen. */
(function () {
  var ICS = 'https://abvinnsbruck.webling.ch/calendar/ics/0hp4P1DbWZ41g30U.ics';
  var MAX = 6;
  var box = document.getElementById('cal');
  if (!box) return;
  var list = box.querySelector('[data-cal-list]');
  var state = box.querySelector('[data-cal-state]');
  function unfold(t) {
    return t.replace(/\r\n/g, '\n').replace(/\n[ \t]/g, '');
  }
  function unesc(v) {
    return v.replace(/\\n/gi, ' ').replace(/\\,/g, ',').replace(/\\;/g, ';').replace(/\\\\/g, '\\');
  }
  function parseDate(v) {
    var m = v.match(/(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2}))?/);
    if (!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)));
    return {
      date: d,
      allDay: !m[4]
    };
  }
  function parse(text) {
    var out = [],
      cur = null;
    unfold(text).split('\n').forEach(function (line) {
      if (line === 'BEGIN:VEVENT') {
        cur = {};
        return;
      }
      if (line === 'END:VEVENT') {
        if (cur && cur.start) out.push(cur);
        cur = null;
        return;
      }
      if (!cur) return;
      var i = line.indexOf(':');
      if (i < 0) return;
      var key = line.slice(0, i).split(';')[0].toUpperCase();
      var val = line.slice(i + 1);
      if (key === 'SUMMARY') cur.title = unesc(val);else if (key === 'LOCATION') cur.place = unesc(val);else if (key === 'DTSTART') cur.start = parseDate(val);else if (key === 'DTEND') cur.end = parseDate(val);
    });
    return out;
  }
  var DAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  function fmtDay(d) {
    return DAYS[d.getDay()] + ', ' + String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear();
  }
  function fmtTime(d) {
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function render(events) {
    var now = Date.now();
    var up = events.filter(function (e) {
      return e.start.date.getTime() >= now - 36e5;
    }).sort(function (a, b) {
      return a.start.date - b.start.date;
    }).slice(0, MAX);
    if (!up.length) {
      state.textContent = 'Derzeit sind keine Termine eingetragen. Alle kommenden Veranstaltungen findest du im Mitgliederportal.';
      return;
    }
    state.remove();
    list.innerHTML = up.map(function (e) {
      var d = e.start.date,
        when = fmtDay(d);
      var time = e.start.allDay ? 'Ganztägig' : fmtTime(d) + (e.end && !e.end.allDay ? '–' + fmtTime(e.end.date) : ' Uhr');
      var meta = [];
      meta.push('<b>Wann:</b> ' + time);
      if (e.place) meta.push('<b>Wo:</b> ' + e.place.replace(/</g, '&lt;'));
      return '<div class="evt"><div class="evt__when">' + when + '</div><div><h3>' + (e.title || 'Veranstaltung').replace(/</g, '&lt;') + '</h3><p class="evt__meta">' + meta.join(' · ') + '</p></div></div>';
    }).join('');
  }
  state.textContent = 'Termine werden geladen …';
  fetch(ICS, {
    cache: 'no-store'
  }).then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.text();
  }).then(function (t) {
    render(parse(t));
  }).catch(function () {
    state.innerHTML = 'Die Termine können hier nicht automatisch angezeigt werden. ' + 'Abonniere den Kalender oder sieh im <a href="https://abvinnsbruck.webling.ch/portal#/upcoming_events" rel="noopener">Mitgliederportal</a> nach.';
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "website/calendar.js", error: String((e && e.message) || e) }); }

// website/nav.js
try { (() => {
(function () {
  var b = document.querySelector('.nav__toggle'),
    n = document.getElementById('nav');
  if (!b || !n) return;
  b.addEventListener('click', function () {
    var o = n.classList.toggle('open');
    b.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "website/nav.js", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.ToastStack = __ds_scope.ToastStack;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.RadioGroup = __ds_scope.RadioGroup;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
