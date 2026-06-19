import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-[96px] w-full resize-none rounded-lg border bg-surface px-3.5 py-3 text-sm text-foreground shadow-sm transition-all duration-150 placeholder:text-foreground-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
        error
          ? "border-red-500/70 focus-visible:ring-red-500"
          : "border-border hover:border-border-hover",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";
