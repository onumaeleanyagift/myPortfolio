import type { ReactNode, MouseEventHandler, ButtonHTMLAttributes } from "react";

type ActionButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
  target?: string;
  rel?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
};

export default function ActionButton({
  children,
  href,
  variant = "primary",
  className = "",
  target,
  rel,
  onClick,
  type = "button",
}: ActionButtonProps) {
  const classes = `action-button button-${variant} ${className}`.trim();

  if (href) {
    return <a className={classes} href={href} target={target} rel={rel}>{children}</a>;
  }

  return <button className={classes} onClick={onClick} type={type}>{children}</button>;
}
