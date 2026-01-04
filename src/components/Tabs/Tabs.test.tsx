import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Badge } from "@/components/Badge";
import { Tabs } from "./Tabs.view";

describe("Tabs Component", () => {
  // ==========================================
  // CHILDREN API TESTS
  // ==========================================
  describe("Children API", () => {
    it("renders tabs with children correctly", () => {
      render(
        <Tabs defaultValue="tab1">
          <Tabs.TabList>
            <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
            <Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
          </Tabs.TabList>
          <Tabs.TabPanel value="tab1">Content 1</Tabs.TabPanel>
          <Tabs.TabPanel value="tab2">Content 2</Tabs.TabPanel>
        </Tabs>,
      );

      expect(screen.getByRole("tab", { name: "Tab 1" })).toBeInTheDocument();
      expect(screen.getByRole("tab", { name: "Tab 2" })).toBeInTheDocument();
      expect(screen.getByText("Content 1")).toBeVisible();
      expect(screen.getByText("Content 2")).not.toBeVisible();
    });

    it("switches tabs on click", async () => {
      const user = userEvent.setup();

      render(
        <Tabs defaultValue="tab1">
          <Tabs.TabList>
            <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
            <Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
          </Tabs.TabList>
          <Tabs.TabPanel value="tab1">Content 1</Tabs.TabPanel>
          <Tabs.TabPanel value="tab2">Content 2</Tabs.TabPanel>
        </Tabs>,
      );

      const tab2 = screen.getByRole("tab", { name: "Tab 2" });
      await user.click(tab2);

      expect(screen.getByText("Content 2")).toBeVisible();
      expect(screen.getByText("Content 1")).not.toBeVisible();
    });

    it("renders badge in tab", () => {
      render(
        <Tabs defaultValue="tab1">
          <Tabs.TabList>
            <Tabs.Tab value="tab1" badge={<Badge>99</Badge>}>
              Inbox
            </Tabs.Tab>
          </Tabs.TabList>
          <Tabs.TabPanel value="tab1">Inbox Content</Tabs.TabPanel>
        </Tabs>,
      );

      expect(screen.getByText("99")).toBeInTheDocument();
    });

    it("inherits variant from TabList", () => {
      render(
        <Tabs defaultValue="tab1">
          <Tabs.TabList variant="underline">
            <Tabs.Tab value="tab1">Tab 1 (Inherited)</Tabs.Tab>
            <Tabs.Tab value="tab2" variant="pill">
              Tab 2 (Override)
            </Tabs.Tab>
          </Tabs.TabList>
          <Tabs.TabPanel value="tab1">Content 1</Tabs.TabPanel>
          <Tabs.TabPanel value="tab2">Content 2</Tabs.TabPanel>
        </Tabs>,
      );

      const tab1 = screen.getByRole("tab", { name: "Tab 1 (Inherited)" });
      const tab2 = screen.getByRole("tab", { name: "Tab 2 (Override)" });

      expect(tab1.className).toMatch(/underline/);
      expect(tab2.className).toMatch(/pill/);
    });
  });

  // ==========================================
  // ITEMS API TESTS
  // ==========================================
  describe("Items API", () => {
    it("renders tabs from items Record", () => {
      render(
        <Tabs
          items={{
            tab1: { label: "Tab 1", content: "Content 1" },
            tab2: { label: "Tab 2", content: "Content 2" },
          }}
        />,
      );

      expect(screen.getByRole("tab", { name: "Tab 1" })).toBeInTheDocument();
      expect(screen.getByRole("tab", { name: "Tab 2" })).toBeInTheDocument();
      expect(screen.getByText("Content 1")).toBeVisible();
    });

    it("auto-selects first item when no defaultValue", () => {
      render(
        <Tabs
          items={{
            tab1: { label: "Tab 1", content: "Content 1" },
            tab2: { label: "Tab 2", content: "Content 2" },
          }}
        />,
      );

      expect(screen.getByRole("tab", { name: "Tab 1" })).toHaveAttribute("aria-selected", "true");
      expect(screen.getByText("Content 1")).toBeVisible();

      expect(screen.getByRole("tab", { name: "Tab 2" })).toHaveAttribute("aria-selected", "false");
      expect(screen.getByText("Content 2")).not.toBeVisible();
    });
  });
});

// ==========================================
// KEYBOARD NAVIGATION
// ==========================================
describe("Keyboard Navigation", () => {
  it("moves focus but DOES NOT select on arrow keys", () => {
    render(
      <Tabs defaultValue="tab1">
        <Tabs.TabList>
          <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
          <Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
        </Tabs.TabList>
        <Tabs.TabPanel value="tab1">Content 1</Tabs.TabPanel>
        <Tabs.TabPanel value="tab2">Content 2</Tabs.TabPanel>
      </Tabs>,
    );

    const tab1 = screen.getByRole("tab", { name: "Tab 1" });
    const tab2 = screen.getByRole("tab", { name: "Tab 2" });

    tab1.focus();
    fireEvent.keyDown(tab1, { key: "ArrowRight" });

    expect(tab2).toHaveFocus();

    expect(tab1).toHaveAttribute("aria-selected", "true");
    expect(tab2).toHaveAttribute("aria-selected", "false");
    expect(screen.getByText("Content 1")).toBeVisible();
  });

  it("selects tab on Enter key", async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="tab1">
        <Tabs.TabList>
          <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
          <Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
        </Tabs.TabList>
        <Tabs.TabPanel value="tab1">Content 1</Tabs.TabPanel>
        <Tabs.TabPanel value="tab2">Content 2</Tabs.TabPanel>
      </Tabs>,
    );

    const tab2 = screen.getByRole("tab", { name: "Tab 2" });

    tab2.focus();
    await user.keyboard("{Enter}");

    expect(tab2).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Content 2")).toBeVisible();
  });
});

// ==========================================
// ACCESSIBILITY
// ==========================================
describe("Accessibility", () => {
  it("has correct ARIA roles", () => {
    render(
      <Tabs defaultValue="tab1">
        <Tabs.TabList>
          <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
        </Tabs.TabList>
        <Tabs.TabPanel value="tab1">Content 1</Tabs.TabPanel>
      </Tabs>,
    );

    expect(screen.getByRole("tablist")).toBeInTheDocument();
    expect(screen.getByRole("tab")).toBeInTheDocument();
    expect(screen.getByRole("tabpanel")).toBeInTheDocument();
  });

  it("sets aria-selected correctly", async () => {
    const user = userEvent.setup();

    render(
      <Tabs defaultValue="tab1">
        <Tabs.TabList>
          <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
          <Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
        </Tabs.TabList>
        <Tabs.TabPanel value="tab1">Content 1</Tabs.TabPanel>
        <Tabs.TabPanel value="tab2">Content 2</Tabs.TabPanel>
      </Tabs>,
    );

    const tab1 = screen.getByRole("tab", { name: "Tab 1" });
    const tab2 = screen.getByRole("tab", { name: "Tab 2" });

    expect(tab1).toHaveAttribute("aria-selected", "true");
    expect(tab2).toHaveAttribute("aria-selected", "false");

    await user.click(tab2);

    expect(tab1).toHaveAttribute("aria-selected", "false");
    expect(tab2).toHaveAttribute("aria-selected", "true");
  });

  it("manages tabIndex correctly (roving tabindex)", () => {
    render(
      <Tabs defaultValue="tab1">
        <Tabs.TabList>
          <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
          <Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
        </Tabs.TabList>
        <Tabs.TabPanel value="tab1">Content 1</Tabs.TabPanel>
        <Tabs.TabPanel value="tab2">Content 2</Tabs.TabPanel>
      </Tabs>,
    );

    const tab1 = screen.getByRole("tab", { name: "Tab 1" });
    const tab2 = screen.getByRole("tab", { name: "Tab 2" });

    expect(tab1).toHaveAttribute("tabIndex", "0");
    expect(tab2).toHaveAttribute("tabIndex", "-1");
  });
});
