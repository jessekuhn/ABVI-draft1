import * as React from "react";

/**
 * The ABV logo lockup. Four approved files, per the Corporate Identity sheet:
 * emblem (circle + name, default when there is room) and wordmark (name only,
 * when space is tight), each in a dark and a white version.
 */
export interface LogoProps {
  variant?: "emblem" | "wordmark";
  /** "dark" = navy/brown artwork for light backgrounds; "light" = white artwork for dark backgrounds. */
  tone?: "dark" | "light";
  /** Rendered height in px. Emblem: 56px minimum. Wordmark: 28px minimum. */
  height?: number;
  /** Path to the folder holding the logo PNGs, relative to the page. Default "assets". */
  assetBase?: string;
  href?: string;
  className?: string;
}

export declare function Logo(props: LogoProps): JSX.Element;
