import * as React from "react";

/** Square checkbox with a Brown fill when checked. Independent on/off choices. */
export interface CheckboxProps {
  label?: React.ReactNode;
  /** Small secondary line under the label — good for consent copy. */
  description?: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  name?: string;
  value?: string;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export declare function Checkbox(props: CheckboxProps): JSX.Element;
