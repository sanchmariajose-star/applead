import { ButtonHTMLAttributes, ReactNode } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
}

export default function Button({ variant = "secondary", children, className = "", ...rest }: Props) {
  const base =
    "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer";

  const styles = {
    primary: {
      backgroundColor: "var(--color-primary)",
      color: "var(--color-surface)",
    },
    secondary: {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-text)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--color-text-muted)",
      border: "1px solid var(--color-border)",
    },
  }[variant];

  return (
    <button className={`${base} ${className}`} style={styles} {...rest}>
      {children}
    </button>
  );
}
