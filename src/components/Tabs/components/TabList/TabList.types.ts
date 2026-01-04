import type { ReactNode } from "react";
import type { TabVariant } from "../Tab/Tab.types";

export interface TabListProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: TabVariant;
}
