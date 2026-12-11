import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Stisk: krátké zmenšení na 0.97 (100 ms), hover jen barva (150 ms).
 * Při omezeném pohybu zůstane jen změna barvy.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-display font-semibold transition-[transform,background-color,border-color,color] duration-150 ease-out select-none disabled:pointer-events-none disabled:opacity-50 motion-safe:active:scale-[0.97] motion-safe:active:duration-100 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-signal text-white hover:bg-signal-deep",
        navy: "bg-navy text-white hover:bg-navy-soft",
        outline:
          "border border-line bg-paper text-ink hover:border-navy hover:text-navy",
        ghostLight:
          "border border-white/40 bg-white/5 text-white hover:border-white/70 hover:bg-white/10",
        link: "text-navy underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        md: "h-11 px-5 text-[0.95rem]",
        lg: "h-[3.25rem] px-7 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
