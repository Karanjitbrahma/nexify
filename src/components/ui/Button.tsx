"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", icon, children, ...props }, ref) => {
    
    const variants = {
      primary: "bg-foreground text-background hover:bg-neutral-800",
      secondary: "bg-accent text-white hover:opacity-90",
      outline: "border-2 border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background",
      ghost: "bg-transparent text-foreground hover:opacity-70",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg font-medium",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center rounded-full transition-colors duration-300 ease-out",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
        {icon && <span className="ml-2 group-hover:translate-x-1 transition-transform">{icon}</span>}
      </motion.button>
    );
  }
);
Button.displayName = "Button";

export { Button };
