import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import styles from "./Badge.module.scss";
import { Badge } from "./Badge.view";

describe("Badge Component", () => {
  it("renders correctly with default props", () => {
    render(<Badge>Default</Badge>);
    const badge = screen.getByTestId("badge");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent("Default");
    expect(badge).toHaveClass(styles.badge);
    expect(badge).toHaveClass(styles["badge--neutral"]);
  });

  it("applies correct variant classes", () => {
    const { rerender } = render(<Badge variant="positive">Positive</Badge>);
    let badge = screen.getByTestId("badge");
    expect(badge).toHaveClass(styles["badge--positive"]);

    rerender(<Badge variant="negative">Negative</Badge>);
    badge = screen.getByTestId("badge");
    expect(badge).toHaveClass(styles["badge--negative"]);
  });

  it("supports custom className and merges it correctly", () => {
    render(<Badge className="custom-test-class">Custom</Badge>);
    const badge = screen.getByTestId("badge");
    expect(badge).toHaveClass(styles.badge);
    expect(badge).toHaveClass("custom-test-class");
  });

  it("passes through HTML attributes and accessibility props", () => {
    render(
      <Badge id="test-id" role="status" aria-label="Status Badge" data-custom="value">
        Info
      </Badge>,
    );
    const badge = screen.getByTestId("badge");

    expect(badge).toHaveAttribute("id", "test-id");
    expect(badge).toHaveAttribute("role", "status");
    expect(badge).toHaveAttribute("aria-label", "Status Badge");
    expect(badge).toHaveAttribute("data-custom", "value");
  });
});
