import * as React from "react";

/** Mutually exclusive choice. Wrap several in RadioGroup and share one `name`. */
export interface RadioProps {
  label?: React.ReactNode;
  description?: React.ReactNode;
  name?: string;
  value?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface RadioGroupProps {
  /** Uppercase micro-caps legend. */
  legend?: React.ReactNode;
  direction?: "column" | "row";
  className?: string;
  children?: React.ReactNode;
}

export declare function Radio(props: RadioProps): JSX.Element;
export declare function RadioGroup(props: RadioGroupProps): JSX.Element;
