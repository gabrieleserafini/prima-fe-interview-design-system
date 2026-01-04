import type { ReactElement, ReactNode } from "react";
import type { Tab } from "./components/Tab";
import type { TabVariant } from "./components/Tab/Tab.types";
import type { TabList } from "./components/TabList";
import type { TabPanel } from "./components/TabPanel";

interface TabItem {
  /** Label displayed on the tab */
  label: ReactNode;
  /** Content displayed in the tab panel */
  content: ReactNode;
  /** Optional badge displayed next to the label */
  badge?: ReactNode;
}

type TabItemsMap = Record<string, TabItem>;

type TabsChildren =
  | ReactElement<typeof TabList>
  | ReactElement<typeof Tab>
  | ReactElement<typeof TabPanel>
  | ReactElement<typeof TabList | typeof Tab | typeof TabPanel>[];

// ==========================================
// DISCRIMINATED UNION FOR MUTUALLY EXCLUSIVE PROPS
// ==========================================

interface TabsBaseProps {
  /** Initial selected tab value */
  defaultValue?: string;
  /** Selected tab value */
  value?: string;
  onValueChange?: (value: string) => void;
}

interface TabsWithItems extends TabsBaseProps {
  items: TabItemsMap;
  /**
   * Variant for tabs
   * @default 'pill'
   */
  variant?: TabVariant;
  /** Children must NOT be provided when using items */
  children?: never;
}

interface TabsWithChildren extends TabsBaseProps {
  /** Compound component children (TabList, Tab, TabPanel) */
  children: ReactNode;
  /** Items must NOT be provided when using children */
  items?: never;
  /** Variant is ignored with children */
  variant?: never;
}

type TabsProps = TabsWithItems | TabsWithChildren;

interface TabsContextType {
  value: string;
  onValueChange: (value: string) => void;
  idPrefix: string;
}

// ==========================================
// TYPE GUARDS
// ==========================================

export const isItemsAPI = (props: TabsProps): props is TabsWithItems => {
  return "items" in props && props.items !== undefined;
};

export type {
  TabsContextType,
  TabsProps,
  TabsWithChildren,
  TabsWithItems,
  TabsChildren,
  TabItemsMap,
  TabItem,
};
