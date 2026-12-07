import { cn } from "./utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "onDark";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60";

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-sm sm:text-base",
  lg: "h-14 px-8 text-base",
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white shadow-md hover:bg-primary-hover hover:shadow-lg",
  secondary: "bg-neutral-900 text-white hover:bg-neutral-800",
  outline: "border-2 border-primary bg-white text-primary hover:bg-primary hover:text-white",
  ghost: "text-neutral-800 hover:bg-neutral-100",
  onDark:
    "border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/20",
};

/**
 * Single source of truth for CTA styling, shared by <Button>, <Link> and <a>.
 */
export function buttonClass({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(base, sizes[size], variants[variant], className);
}
