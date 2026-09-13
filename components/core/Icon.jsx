import React from "react";
import { injectOnce, cx } from "../style.js";

const CSS = `
.abv-icon{display:inline-block;flex:none;background-color:currentColor;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center;-webkit-mask-size:contain;mask-size:contain;vertical-align:middle}
`;

const CDN = "https://cdn.jsdelivr.net/npm/lucide-static@0.475.0/icons/";

export function Icon({ name, size = 20, className, style, ...rest }) {
  injectOnce("abv-icon", CSS);
  const url = "url(\"" + CDN + name + ".svg\")";
  return (
    <span
      role="presentation"
      className={cx("abv-icon", className)}
      style={{ width: size + "px", height: size + "px", WebkitMaskImage: url, maskImage: url, ...style }}
      {...rest}
    />
  );
}
