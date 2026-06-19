import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, type, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "flex h-11 w-full rounded-lg border bg-surface px-3.5 py-2 text-sm text-foreground shadow-sm transition-all duration-150 placeholder:text-foreground-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
        error
          ? "border-red-500/70 focus-visible:ring-red-500"
          : "border-border hover:border-border-hover",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";
