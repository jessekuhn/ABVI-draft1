import * as React from "react";

/**
 * Thin wrapper around a Lucide glyph, tinted with `currentColor` via CSS mask.
 * Intentional addition: the brand material ships no icon set, and Lucide's
 * 1.5–2px mono-line drawing is the closest match to the line-art emblem.
 */
export interface IconProps {
  /** Lucide icon id, kebab-case, e.g. "calendar-days", "arrow-right", "users". */
  name: string;
  /** Square size in px. 16 inline with text, 20 in controls, 28+ in feature blocks. */
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export declare function Icon(props: IconProps): JSX.Element;
