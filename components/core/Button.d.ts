import * as React from "react";

/**
 * The primary action control. Primary = Brown fill; secondary = Gunmetal outline
 * that inverts on hover; ghost = text-only for tertiary actions; inverse = white
 * fill for dark panels.
 */
export interface ButtonProps {
  /** Visual weight. Only one primary button per view. */
  variant?: "primary" | "secondary" | "ghost" | "inverse";
  /** sm renders uppercase, letter-spaced micro-caps; md is the default control height (44px). */
  size?: "sm" | "md" | "lg";
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  /** Renders an <a> instead of a <button>. */
  href?: string;
  disabled?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
}

export declare function Button(props: ButtonProps): JSX.Element;
