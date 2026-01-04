import { createContext, use, useCallback, useId, useMemo, useState } from "react";
import { isItemsAPI, type TabsContextType, type TabsProps } from "./Tabs.types";

export const useTabs = (props: TabsProps) => {
  const { defaultValue, value: controlledValue, onValueChange } = props;

  const initialValue = useMemo(() => {
    if (defaultValue) return defaultValue;

    if (isItemsAPI(props)) {
      const entries = Object.entries(props.items);
      return entries[0]?.[0] ?? "";
    }

    return "";
  }, [defaultValue, props]);

  const [uncontrolledValue, setUncontrolledValue] = useState(initialValue);

  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : uncontrolledValue;

  const onValueChangeCallback = useCallback(
    (newValue: string) => {
      if (!isControlled) {
        setUncontrolledValue(newValue);
      }
      onValueChange?.(newValue);
    },
    [isControlled, onValueChange],
  );

  const idPrefix = useId();

  return {
    value,
    onValueChange: onValueChangeCallback,
    idPrefix,
  };
};

export const TabsContext = createContext<TabsContextType | null>(null);

export const useTabsContext = (): TabsContextType => {
  const context = use(TabsContext);
  if (!context) {
    throw new Error("Tabs sub-components must be used within a Tabs component");
  }
  return context;
};
