import classNames from "classnames";
import type React from "react";
import styles from "./Badge.module.scss";
import type { BadgeProps } from "./Badge.types";

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "neutral",
  className,
  ...rest
}) => {
  const rootClassName = classNames(styles.badge, styles[`badge--${variant}`], className);

  return (
    <span className={rootClassName} data-testid="badge" {...rest}>
      {children}
    </span>
  );
};
