import * as React from "react";

/** Single-line (or multiline) text field with an uppercase micro-caps label. */
export interface InputProps {
  label?: React.ReactNode;
  /** Helper text under the field. Replaced by `error` when that is set. */
  hint?: React.ReactNode;
  /** Error message; also turns the border and hint critical-red. */
  error?: React.ReactNode;
  required?: boolean;
  size?: "sm" | "md" | "lg";
  /** Leading affix — an Icon or a short string such as "€". */
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  /** Renders a <textarea> instead of an <input>. */
  multiline?: boolean;
  rows?: number;
  type?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export declare function Input(props: InputProps): JSX.Element;
