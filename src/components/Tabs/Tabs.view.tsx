import classNames from "classnames";
import type React from "react";
import { memo, useMemo } from "react";
import { Tab } from "./components/Tab";
import { TabList } from "./components/TabList";
import { TabPanel } from "./components/TabPanel";
import styles from "./Tabs.module.scss";
import * as sv from "./Tabs.services";
import type * as TabsTypes from "./Tabs.types";
import { isItemsAPI } from "./Tabs.types";

// ITEMS RENDERER

const TabsItemsRenderer = memo(function TabsItemsRenderer({
  items,
  variant,
}: TabsTypes.TabsWithItems) {
  const entries = useMemo(() => Object.entries(items), [items]);

  return (
    <>
      <TabList variant={variant}>
        {entries.map(([value, item]) => (
          <Tab key={value} value={value} badge={item.badge} variant={variant}>
            {item.label}
          </Tab>
        ))}
      </TabList>
      {entries.map(([value, item]) => (
        <TabPanel key={value} value={value}>
          {item.content}
        </TabPanel>
      ))}
    </>
  );
});

// CHILDREN RENDERER

const TabsChildrenRenderer = memo(function TabsChildrenRenderer({
  children,
}: TabsTypes.TabsWithChildren) {
  return <>{children}</>;
});

// ==========================================
// MAIN TABS COMPONENT
// ==========================================

const TabsRoot: React.FC<TabsTypes.TabsProps> = (props) => {
  const contextValue = sv.useTabs(props);

  return (
    <sv.TabsContext value={contextValue}>
      <div className={classNames(styles.tabs)}>
        {isItemsAPI(props) ? (
          <TabsItemsRenderer items={props.items} variant={props.variant ?? "pill"} />
        ) : (
          <TabsChildrenRenderer>{props.children}</TabsChildrenRenderer>
        )}
      </div>
    </sv.TabsContext>
  );
};

export const Tabs = Object.assign(TabsRoot, {
  TabList,
  Tab,
  TabPanel,
});
