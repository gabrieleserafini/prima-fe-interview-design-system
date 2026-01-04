import type { ReactNode } from "react";

export type TabVariant = "pill" | "underline";

export interface TabProps {
  /** The content (label) of the tab */
  children: ReactNode;
  /** Unique value identifier for the tab */
  value: string;
  badge?: ReactNode;
  variant?: TabVariant;
}
