import React from "react";
import { injectOnce, cx } from "../style.js";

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

export function Logo({ variant = "emblem", tone = "dark", height = 72, assetBase = "assets", href, className, ...rest }) {
  injectOnce("abv-logo", CSS);
  const file = FILES[variant + "-" + tone];
  const img = (
    <img
      src={assetBase.replace(/\/$/, "") + "/" + file}
      alt="Akademischer Börsenverein Innsbruck"
      style={{ height: height + "px" }}
    />
  );
  const cls = cx("abv-logo", href && "abv-logo--link", className);
  if (href) return <a className={cls} href={href} style={{ height: height + "px" }} {...rest}>{img}</a>;
  return <span className={cls} style={{ height: height + "px" }} {...rest}>{img}</span>;
}
