import * as React from "react";

/** A small, non-interactive status or category label in uppercase micro-caps. */
export interface BadgeProps {
  tone?: "neutral" | "positive" | "attention" | "critical" | "accent";
  variant?: "soft" | "solid" | "outline";
  size?: "sm" | "md";
  className?: string;
  children?: React.ReactNode;
}

export declare function Badge(props: BadgeProps): JSX.Element;
