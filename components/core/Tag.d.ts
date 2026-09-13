import * as React from "react";

/** A pill-shaped, interactive chip — filters and multi-select choices. */
export interface TagProps {
  /** Selected chips fill with Oxford Blue. */
  selected?: boolean;
  /** Passing onClick makes the chip a real button. */
  onClick?: (e: React.MouseEvent) => void;
  /** Passing onRemove adds a dismiss affordance. */
  onRemove?: (e: React.MouseEvent) => void;
  className?: string;
  children?: React.ReactNode;
}

export declare function Tag(props: TagProps): JSX.Element;
