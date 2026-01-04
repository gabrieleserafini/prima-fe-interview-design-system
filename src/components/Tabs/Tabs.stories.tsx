import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "@/components/Badge";
import { Tabs } from "./Tabs.view";

const meta: Meta<typeof Tabs> = {
  title: "Components/Tabs",
  component: Tabs,
  subcomponents: {
    "Tabs.TabList": Tabs.TabList,
    "Tabs.Tab": Tabs.Tab,
    "Tabs.TabPanel": Tabs.TabPanel,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["pill", "underline"],
      description: "Visual style of the tabs",
      table: {
        defaultValue: { summary: "pill" },
      },
    },
    defaultValue: {
      control: "text",
      description: "The default selected tab value (uncontrolled mode)",
    },
    value: {
      control: "text",
      description: "The selected tab value (controlled mode)",
    },
    onValueChange: {
      action: "value changed",
      description: "Callback fired when the selected tab changes",
    },
    items: {
      control: "object",
      description: "Map of tab items (Data-driven API)",
    },
    children: {
      control: false,
      description: "Children components (Compound Component API)",
    },
  },
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const ChildrenPill: Story = {
  name: "Children API - Pill",
  render: ({ variant, items, ...args }) => (
    <Tabs defaultValue="emails" {...args}>
      <Tabs.TabList variant={variant}>
        <Tabs.Tab value="emails">Emails</Tabs.Tab>
        <Tabs.Tab value="files">Files</Tabs.Tab>
        <Tabs.Tab value="edits">Edits</Tabs.Tab>
      </Tabs.TabList>
      <Tabs.TabPanel value="emails">Emails content</Tabs.TabPanel>
      <Tabs.TabPanel value="files">Files content</Tabs.TabPanel>
      <Tabs.TabPanel value="edits">Edits content</Tabs.TabPanel>
    </Tabs>
  ),
  argTypes: {
    items: { table: { disable: true } },
  },
};

export const ChildrenWithBadges: Story = {
  name: "Children API - With Badges",
  render: ({ variant, items, ...args }) => (
    <Tabs defaultValue="inbox" {...args}>
      <Tabs.TabList variant={variant}>
        <Tabs.Tab value="inbox" badge={<Badge variant="positive">3</Badge>}>
          Inbox
        </Tabs.Tab>
        <Tabs.Tab value="spam" badge={<Badge variant="negative">12</Badge>}>
          Spam
        </Tabs.Tab>
        <Tabs.Tab value="archived" badge={<Badge variant="neutral">99+</Badge>}>
          Archived
        </Tabs.Tab>
      </Tabs.TabList>
      <Tabs.TabPanel value="inbox">Inbox Content</Tabs.TabPanel>
      <Tabs.TabPanel value="spam">Spam Content</Tabs.TabPanel>
      <Tabs.TabPanel value="archived">Archived Content</Tabs.TabPanel>
    </Tabs>
  ),
  argTypes: {
    items: { table: { disable: true } },
  },
};

export const ItemsApiUnderline: Story = {
  name: "Items API - Underline",
  args: {
    variant: "underline",
    items: {
      account: { label: "Account", content: "Account settings" },
      password: { label: "Password", content: "Password settings" },
      settings: { label: "Settings", content: "General settings" },
    },
  },
  argTypes: {
    children: { table: { disable: true } },
  },
};

export const OverflowScrolling: Story = {
  name: "Overflow Scrolling",
  args: {
    variant: "pill",
    items: Object.fromEntries(
      Array.from({ length: 20 }).map((_, i) => [
        `tab${i}`,
        { label: `Tab ${i + 1}`, content: `Content for Tab ${i + 1}` },
      ]),
    ),
  },
  argTypes: {
    children: { table: { disable: true } },
  },
};
