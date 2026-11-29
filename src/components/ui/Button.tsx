"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "soft" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    const variants = {
      primary: "bg-navy text-white hover:bg-navy-hover",
      outline:
        "border border-navy/15 bg-white text-navy hover:border-navy/40 hover:bg-cream",
      soft:
        "bg-cream text-navy hover:bg-navy/5",
      ghost:
        "text-text-body hover:text-navy hover:bg-navy/5",
    };

    const sizes = {
      sm: "px-3.5 py-2 text-xs",
      md: "px-5 py-2.5 text-sm",
      lg: "px-7 py-3.5 text-sm",
    };

    return (
      <Comp
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg font-body font-medium tracking-tight transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          variants[variant],
          sizes[size],
          className
        )}
        {...(asChild ? {} : { type: "button" })}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
export default Button;
