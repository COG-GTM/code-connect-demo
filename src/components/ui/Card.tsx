import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  highlighted?: boolean;
}

export const Card = ({ children, className = "", highlighted = false }: CardProps) => {
  return (
    <div
      className={`rounded-strong border bg-white transition-shadow duration-200 hover:shadow-lg ${
        highlighted
          ? "border-brand ring-2 ring-brand/20 shadow-md"
          : "border-border"
      } ${className}`}
    >
      {children}
    </div>
  );
};

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export const CardHeader = ({ children, className = "" }: CardHeaderProps) => {
  return <div className={`p-6 pb-0 ${className}`}>{children}</div>;
};

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export const CardContent = ({ children, className = "" }: CardContentProps) => {
  return <div className={`p-6 ${className}`}>{children}</div>;
};

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export const CardFooter = ({ children, className = "" }: CardFooterProps) => {
  return <div className={`p-6 pt-0 ${className}`}>{children}</div>;
};
