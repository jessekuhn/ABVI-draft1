import * as React from "react";

/** Oxford Blue label on hover/focus. Single short line only — never interactive content. */
export interface TooltipProps {
  content: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  className?: string;
  children?: React.ReactNode;
}

export declare function Tooltip(props: TooltipProps): JSX.Element;
