import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-tip{position:relative;display:inline-flex}
.abv-tip__bubble{position:absolute;z-index:50;background:var(--oxford-blue);color:var(--white);font-family:var(--font-sans);font-size:var(--text-xs);line-height:var(--leading-normal);padding:6px var(--space-3);border-radius:var(--radius-sm);white-space:nowrap;opacity:0;pointer-events:none;transition:opacity var(--duration-fast) var(--ease-standard);box-shadow:var(--shadow-sm)}
.abv-tip:hover .abv-tip__bubble,.abv-tip:focus-within .abv-tip__bubble{opacity:1}
.abv-tip__bubble--top{bottom:calc(100% + 8px);left:50%;transform:translateX(-50%)}
.abv-tip__bubble--bottom{top:calc(100% + 8px);left:50%;transform:translateX(-50%)}
.abv-tip__bubble--left{right:calc(100% + 8px);top:50%;transform:translateY(-50%)}
.abv-tip__bubble--right{left:calc(100% + 8px);top:50%;transform:translateY(-50%)}
`;

export function Tooltip({ content, side = "top", className, children }) {
  injectOnce("abv-tooltip", CSS);
  return (
    <span className={cx("abv-tip", className)} tabIndex={0}>
      {children}
      <span role="tooltip" className={"abv-tip__bubble abv-tip__bubble--" + side}>{content}</span>
    </span>
  );
}
