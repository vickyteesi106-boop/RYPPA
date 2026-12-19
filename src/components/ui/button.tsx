import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "dark" | "quiet";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border border-forest bg-forest text-[#f6f1e6] hover:bg-forest-deep hover:border-forest-deep",
  secondary:
    "border border-line-strong bg-bg-raised text-ink hover:border-forest hover:bg-forest-soft",
  dark: "border border-on-panel-line bg-transparent text-on-panel hover:bg-on-panel hover:text-panel",
  quiet:
    "border border-transparent bg-transparent text-forest hover:border-line-strong hover:bg-forest-soft",
};

export function buttonClasses({
  variant = "primary",
  className,
}: {
  variant?: ButtonVariant;
  className?: string;
} = {}) {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium tracking-[-0.01em] transition-colors duration-150",
    "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus)]",
    variants[variant],
    className,
  );
}

export function CtaLink({
  href,
  children,
  variant = "primary",
  showArrow = false,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  showArrow?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={buttonClasses({ variant, className })}>
      {children}
      {showArrow ? <ArrowUpRight aria-hidden="true" size={16} /> : null}
    </Link>
  );
}

export function ActionButton({
  children,
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
}) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, className })}
      {...props}
    >
      {children}
    </button>
  );
}
