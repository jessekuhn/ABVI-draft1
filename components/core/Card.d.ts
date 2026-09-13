import * as React from "react";

/**
 * The container for a discrete piece of content — an event, a board member, a
 * partner. Hairline border, 8px radius, near-invisible shadow.
 */
export interface CardProps {
  /** default = white + hairline; muted = Cultured fill; dark = Gunmetal; deep = Oxford Blue; outline/flat drop the shadow. */
  variant?: "default" | "flat" | "outline" | "muted" | "dark" | "deep";
  padding?: "none" | "md" | "lg";
  /** Enlarges the top-right corner to --radius-panel (40px), the CI sheet's panel motif. */
  corner?: boolean;
  /** Adds hover lift + focus ring for cards that are whole click targets. */
  interactive?: boolean;
  /** Uppercase micro-caps label above the title. */
  eyebrow?: React.ReactNode;
  title?: React.ReactNode;
  /** Full-bleed element above the body (image, map, scrim block). */
  media?: React.ReactNode;
  /** Divided footer row, e.g. a Button + metadata. */
  footer?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export declare function Card(props: CardProps): JSX.Element;
