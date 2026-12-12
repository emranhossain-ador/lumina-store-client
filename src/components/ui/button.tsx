import * as React from "react";
import { cn } from "@/lib/utils";

const variants = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
  outline: "border border-border bg-card hover:bg-muted",
  ghost: "hover:bg-muted",
  secondary: "bg-muted hover:bg-muted/70",
  destructive: "bg-destructive text-white hover:bg-destructive/90",
};
const sizes = { default: "h-10 px-4 text-sm", sm: "h-8 px-3 text-xs", lg: "h-12 px-6 text-base", icon: "h-10 w-10" };
type V = keyof typeof variants; type S = keyof typeof sizes;

export const buttonClass = (variant: V = "default", size: S = "default", className?: string) =>
  cn("inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-50", variants[variant], sizes[size], className);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: V; size?: S }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, type = "button", ...p }, ref) => (
  <button ref={ref} type={type} className={buttonClass(variant, size, className)} {...p} />
));
Button.displayName = "Button";
