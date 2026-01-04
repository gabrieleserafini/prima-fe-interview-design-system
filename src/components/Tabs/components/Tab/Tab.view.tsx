import classNames from "classnames";
import type React from "react";
import { useTabListContext } from "@/components/Tabs/components/TabList/TabList.context";
import { useTabsContext } from "@/components/Tabs/Tabs.services";
import styles from "./Tab.module.scss";
import type { TabProps } from "./Tab.types";

export const Tab: React.FC<TabProps> = ({ children, value, badge, variant: explicitVariant }) => {
  const { value: selectedValue, onValueChange, idPrefix } = useTabsContext();
  const tabListContext = useTabListContext();

  const variant = explicitVariant || tabListContext?.variant || "pill";
  const isActive = selectedValue === value;
  const tabId = `${idPrefix}-tab-${value}`;
  const panelId = `${idPrefix}-panel-${value}`;

  const rootClassName = classNames(styles.tab, styles[`tab--${variant}`]);

  return (
    <button
      type="button"
      role="tab"
      id={tabId}
      aria-selected={isActive}
      aria-controls={panelId}
      data-state={isActive ? "active" : "inactive"}
      data-panel-id={panelId}
      data-tab-id={tabId}
      className={rootClassName}
      onClick={() => onValueChange(value)}
      tabIndex={isActive ? 0 : -1}
    >
      {children}
      {badge && <span className={styles.tabBadge}>{badge}</span>}
    </button>
  );
};
