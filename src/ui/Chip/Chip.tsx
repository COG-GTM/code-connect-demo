import { ReactNode } from "react";
import "./chip.css";

type ChipProps = {
  /**
   * Text label displayed in the chip
   */
  label: string;
  /**
   * Visual variant of the chip
   */
  variant?: "default" | "success" | "error" | "info";
  /**
   * Size of the chip
   */
  size?: "small" | "medium";
  /**
   * Optional icon displayed before the label
   */
  icon?: ReactNode;
  /**
   * Whether the chip can be dismissed
   */
  dismissible?: boolean;
  /**
   * Callback when the dismiss button is clicked
   */
  onDismiss?: () => void;
};

export const Chip = ({
  label,
  variant = "default",
  size = "medium",
  icon,
  dismissible = false,
  onDismiss,
}: ChipProps) => {
  return (
    <span className={`chip chip-variant-${variant} chip-size-${size}`}>
      {icon && <span className="chip-icon">{icon}</span>}
      <span className="chip-label">{label}</span>
      {dismissible && (
        <button className="chip-dismiss" onClick={onDismiss} aria-label="Dismiss">
          &times;
        </button>
      )}
    </span>
  );
};
