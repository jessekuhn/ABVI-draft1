import * as React from "react";

/** Transient confirmation or error, bottom-right. ToastStack positions a column of them. */
export interface ToastProps {
  tone?: "neutral" | "positive" | "attention" | "critical";
  title?: React.ReactNode;
  /** Omit to render without a dismiss button. */
  onDismiss?: () => void;
  className?: string;
  children?: React.ReactNode;
}

export interface ToastStackProps {
  children?: React.ReactNode;
}

export declare function Toast(props: ToastProps): JSX.Element;
export declare function ToastStack(props: ToastStackProps): JSX.Element;
