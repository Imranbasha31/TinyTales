"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "soft" | "outline" | "navy";
  size?: "sm" | "md";
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "primary", size = "sm", ...props }, ref) => {
    const variants = {
      primary: "bg-white/95 text-navy border border-navy/10",
      soft: "bg-cream text-text-body border border-navy/10",
      outline: "border border-navy/20 text-navy bg-transparent",
      navy: "bg-navy text-white",
    };

    const sizes = {
      sm: "px-2 py-1 text-[10px] font-heading font-semibold leading-none uppercase tracking-[0.08em]",
      md: "px-2.5 py-1 text-[11px] font-heading font-semibold leading-none uppercase tracking-[0.08em]",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-md font-body",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";

export { Badge };
export default Badge;
