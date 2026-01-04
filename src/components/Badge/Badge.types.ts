export type BadgeVariant = "neutral" | "positive" | "negative";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * The content to be rendered inside the badge.
   */
  children: React.ReactNode;
  /**
   * The visual style variant of the badge.
   * @default 'neutral'
   */
  variant?: BadgeVariant;
}
