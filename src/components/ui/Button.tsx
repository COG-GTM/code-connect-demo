import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "inverse" | "outline";
  size?: "small" | "medium";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  fullWidth?: boolean;
}

export const Button = ({
  children,
  variant = "primary",
  size = "medium",
  className = "",
  onClick,
  disabled = false,
  fullWidth = false,
}: ButtonProps) => {
  const base =
    "inline-flex items-center justify-center font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50";

  const variants: Record<string, string> = {
    primary:
      "bg-brand text-white hover:bg-brand-hover active:bg-brand-active disabled:bg-surface-inactive disabled:text-text-subdued",
    secondary:
      "bg-brand-secondary text-white hover:bg-brand-secondary-hover active:bg-brand-secondary-active disabled:bg-surface-inactive disabled:text-text-subdued",
    inverse:
      "bg-white text-text-body border border-border hover:bg-surface-subtle active:bg-surface-inactive disabled:bg-surface-inactive disabled:text-text-subdued",
    outline:
      "bg-transparent text-brand border border-brand hover:bg-accent-blue-100 active:bg-accent-blue-200 disabled:border-surface-inactive disabled:text-text-subdued",
  };

  const sizes: Record<string, string> = {
    small: "text-sm leading-7 px-4 py-1 rounded-heavy",
    medium: "text-base leading-8 px-6 py-2 rounded-heavy",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        fullWidth ? "w-full" : ""
      } ${disabled ? "cursor-not-allowed pointer-events-none" : "cursor-pointer"} ${className}`}
      onClick={onClick}
      disabled={disabled}
      type="button"
    >
      {children}
    </button>
  );
};
