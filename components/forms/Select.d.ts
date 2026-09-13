import * as React from "react";

/** Native select with the ABV field chrome and a CSS chevron. */
export interface SelectProps {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  /** Either plain strings or {value,label} pairs. */
  options?: Array<string | { value: string; label: string }>;
  /** Empty first option, e.g. "Bitte wählen". */
  placeholder?: string;
  size?: "sm" | "md" | "lg";
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export declare function Select(props: SelectProps): JSX.Element;
