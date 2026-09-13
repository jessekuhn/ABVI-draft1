import * as React from "react";

/** Modal over a blurred Oxford Blue scrim. Registration forms, confirmations, event detail. */
export interface DialogProps {
  open?: boolean;
  title?: React.ReactNode;
  /** Uppercase micro-caps line above the title. */
  eyebrow?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  /** Omit to remove the close button and the click-outside behaviour. */
  onClose?: () => void;
  /** Right-aligned action row, typically two Buttons. */
  footer?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export declare function Dialog(props: DialogProps): JSX.Element | null;
