import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-[4px] text-sm font-bold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-[#006ce4] text-white hover:bg-[#0057b8] active:bg-[#004899] disabled:bg-disabled disabled:text-disabled-foreground shadow-sm",
        destructive:
          "bg-[#d4111e] text-white hover:bg-[#ba0f1a]",
        outline:
          "border border-[#006ce4] text-[#006ce4] bg-white hover:bg-[#f0f6fd]",
        secondary:
          "bg-[#003580] text-white hover:bg-[#00224f]",
        ghost: "hover:bg-[#f0f6fd] hover:text-[#006ce4]",
        link: "text-[#006ce4] underline-offset-4 hover:underline disabled:text-disabled-foreground",
        bookingYellow:
          "bg-[#febb02] text-[#1a1a1a] hover:bg-[#e5a802] font-bold",
        headerNav:
          "border border-white/80 text-white bg-transparent hover:bg-white/10 font-medium",
        headerNavActive:
          "border border-white bg-white/15 text-white font-medium",
      },
      size: {
        default: "h-[44px] px-[16px] rounded-[4px] py-[8px]",
        sm: "h-[32px] rounded-[4px] px-[12px] py-[6px] text-xs",
        lg: "h-[48px] rounded-[4px] px-[20px] py-[10px] text-base",
        icon: "h-10 w-10 rounded-[4px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size, className }),
          "cursor-pointer",
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
