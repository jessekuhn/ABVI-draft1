import * as React from "react";

/**
 * Switches between sibling views of the same page — "Bevorstehende" vs "Vergangene
 * Events", board vs advisory board.
 */
export interface TabsProps {
  /** Plain strings, or {value,label,count} for a trailing count. */
  items?: Array<string | { value: string; label: string; count?: number }>;
  /** The selected item's value. Controlled. */
  value?: string;
  onChange?: (value: string) => void;
  /** underline = page-level sections; pill = compact in-card switch. */
  variant?: "underline" | "pill";
  className?: string;
}

export declare function Tabs(props: TabsProps): JSX.Element;
