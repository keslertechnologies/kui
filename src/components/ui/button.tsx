import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "kui:inline-flex kui:items-center kui:justify-center kui:gap-2 kui:whitespace-nowrap kui:rounded-md kui:text-sm kui:font-medium kui:transition-colors kui:focus-visible:outline-none kui:focus-visible:ring-1 kui:focus-visible:ring-ring kui:disabled:pointer-events-none kui:disabled:opacity-50 [&_svg]:kui:pointer-events-none [&_svg]:kui:size-4 [&_svg]:kui:shrink-0",
  {
    variants: {
      variant: {
        default:
          "kui:bg-primary kui:text-primary-foreground kui:shadow kui:hover:bg-primary/90",
        destructive:
          "kui:bg-destructive kui:text-destructive-foreground kui:shadow-sm kui:hover:bg-destructive/90",
        outline:
          "kui:border kui:border-input kui:bg-background kui:shadow-sm kui:hover:bg-accent kui:hover:text-accent-foreground",
        secondary:
          "kui:bg-secondary kui:text-secondary-foreground kui:shadow-sm kui:hover:bg-secondary/80",
        ghost: "kui:hover:bg-accent kui:hover:text-accent-foreground",
        link: "kui:text-primary kui:underline-offset-4 kui:hover:underline",
      },
      size: {
        default: "kui:h-9 kui:px-4 kui:py-2",
        sm: "kui:h-8 kui:rounded-md kui:px-3 kui:text-xs",
        lg: "kui:h-10 kui:rounded-md kui:px-8",
        icon: "kui:h-9 kui:w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn("kui", buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
