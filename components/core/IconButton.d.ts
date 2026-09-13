import * as React from "react";

/** A square, label-less control for a single icon action (search, close, social links). */
export interface IconButtonProps {
  /** Usually an <Icon /> element. */
  icon: React.ReactNode;
  /** Required accessible label — also used as the title attribute. */
  label: string;
  variant?: "ghost" | "outline" | "solid";
  size?: "sm" | "md";
  /** Pill radius instead of the 4px control radius — used for social icon rows. */
  round?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  disabled?: boolean;
}

export declare function IconButton(props: IconButtonProps): JSX.Element;
