import classNames from "classnames";
import type React from "react";
import { useRef } from "react";
import { useTabsContext } from "@/components/Tabs/Tabs.services";
import { TabListContext } from "./TabList.context";
import styles from "./TabList.module.scss";
import * as sv from "./TabList.services";
import type { TabListProps } from "./TabList.types";

export const TabList: React.FC<TabListProps> = ({
  children,
  variant = "pill",
  className,
  ...rest
}) => {
  useTabsContext();
  const listRef = useRef<HTMLDivElement>(null);
  const { handleKeyDown } = sv.useTabListNavigation(listRef);

  const rootClassName = classNames(
    styles.tabList,
    variant === "underline" && styles["tabList--underline"],
    className,
  );

  return (
    <TabListContext.Provider value={{ variant }}>
      <div
        ref={listRef}
        className={rootClassName}
        role="tablist"
        aria-orientation="horizontal"
        onKeyDown={handleKeyDown}
        {...rest}
      >
        {children}
      </div>
    </TabListContext.Provider>
  );
};
