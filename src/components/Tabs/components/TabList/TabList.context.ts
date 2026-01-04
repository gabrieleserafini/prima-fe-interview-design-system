import { createContext, use } from "react";
import type { TabVariant } from "../Tab/Tab.types";

interface TabListContextValue {
  variant: TabVariant;
}

export const TabListContext = createContext<TabListContextValue | null>(null);

export const useTabListContext = () => {
  return use(TabListContext);
};
