import classNames from "classnames";
import type React from "react";
import { useTabsContext } from "@/components/Tabs/Tabs.services";
import styles from "./TabPanel.module.scss";
import type { TabPanelProps } from "./TabPanel.types";

export const TabPanel: React.FC<TabPanelProps> = ({ children, value, className }) => {
  const { value: selectedValue, idPrefix } = useTabsContext();
  const isActive = selectedValue === value;

  return (
    <div
      role="tabpanel"
      id={`${idPrefix}-panel-${value}`}
      aria-labelledby={`${idPrefix}-tab-${value}`}
      data-state={isActive ? "active" : "inactive"}
      className={classNames(styles.tabPanel, className)}
      hidden={!isActive}
    >
      {children}
    </div>
  );
};
