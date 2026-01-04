import type React from "react";
import type { RefObject } from "react";

export const useTabListNavigation = (listRef: RefObject<HTMLDivElement | null>) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const list = listRef.current;
    if (!list) return;

    const tabs = Array.from(list.querySelectorAll('[role="tab"]:not([disabled])')) as HTMLElement[];
    const activeEl = document.activeElement as HTMLElement | null;
    const index = activeEl ? tabs.indexOf(activeEl) : -1;

    if (index === -1) return;

    let nextIndex = index;
    let handled = true;

    switch (e.key) {
      case "ArrowLeft":
        nextIndex = index - 1;
        if (nextIndex < 0) nextIndex = tabs.length - 1;
        break;
      case "ArrowRight":
        nextIndex = index + 1;
        if (nextIndex >= tabs.length) nextIndex = 0;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      default:
        handled = false;
    }

    if (handled) {
      e.preventDefault();
      const nextTab = tabs[nextIndex];
      nextTab?.focus();
    }
  };

  return { handleKeyDown };
};
