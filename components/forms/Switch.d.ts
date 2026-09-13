import * as React from "react";

/** Immediate on/off toggle (44×24 track). For form submissions use Checkbox instead. */
export interface SwitchProps {
  label?: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export declare function Switch(props: SwitchProps): JSX.Element;
