import React from "react";
import { cn } from "../../lib/utils";

const Button = React.forwardRef(({ className, variant = "primary", size = "default", ...props }, ref) => {
  const variants = {
    primary: "bg-[#8B0000] text-white hover:shadow-lg hover:shadow-[#8B0000]/40 shadow-md hover:-translate-y-1 active:translate-y-0",
    secondary: "bg-[var(--color-neutral-200)] text-[var(--color-neutral-900)] hover:bg-[var(--color-neutral-300)] shadow-md hover:-translate-y-1",
    outline: "border-2 border-[#8B0000] bg-transparent text-[#8B0000] hover:bg-[#8B0000]/5 font-semibold",
    ghost: "hover:bg-[var(--color-neutral-100)] text-[var(--color-neutral-900)] hover:text-[#8B0000]",
    link: "text-[#8B0000] underline-offset-4 hover:underline font-semibold",
    accent: "bg-[#1a1a1a] text-white hover:shadow-lg hover:shadow-[#1a1a1a]/40 shadow-md hover:-translate-y-1 active:translate-y-0",
  };

  const sizes = {
    default: "h-10 px-4 py-2 rounded-lg text-sm font-semibold",
    sm: "h-9 rounded-md px-3 text-xs font-semibold",
    lg: "h-12 rounded-lg px-8 text-base font-bold",
    icon: "h-10 w-10 rounded-lg",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Button.displayName = "Button";

export { Button };
