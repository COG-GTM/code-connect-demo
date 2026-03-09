import { ReactNode } from "react";
import "./card.css";

type CardProps = {
  /**
   * React children
   */
  children: ReactNode;
};

type CardHeaderProps = {
  /**
   * Card title text
   */
  title: string;
  /**
   * Optional subtitle text
   */
  subtitle?: string;
};

type CardBodyProps = {
  /**
   * React children
   */
  children: ReactNode;
};

type CardFooterProps = {
  /**
   * React children
   */
  children: ReactNode;
};

export const Card = (props: CardProps) => {
  return <div className="card">{props.children}</div>;
};

export const CardHeader = (props: CardHeaderProps) => {
  return (
    <div className="card-header">
      <h3 className="card-title">{props.title}</h3>
      {props.subtitle && <p className="card-subtitle">{props.subtitle}</p>}
    </div>
  );
};

export const CardBody = (props: CardBodyProps) => {
  return <div className="card-body">{props.children}</div>;
};

export const CardFooter = (props: CardFooterProps) => {
  return <div className="card-footer">{props.children}</div>;
};
