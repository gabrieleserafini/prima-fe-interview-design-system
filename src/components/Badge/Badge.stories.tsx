import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge.view";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["neutral", "positive", "negative"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Neutral: Story = {
  args: {
    children: "Neutral",
    variant: "neutral",
  },
};

export const Positive: Story = {
  args: {
    children: "Positive",
    variant: "positive",
  },
};

export const Negative: Story = {
  args: {
    children: "Negative",
    variant: "negative",
  },
};
