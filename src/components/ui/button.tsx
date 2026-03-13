import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "keslersui:inline-flex keslersui:items-center keslersui:justify-center keslersui:gap-2 keslersui:whitespace-nowrap keslersui:rounded-md keslersui:text-sm keslersui:font-medium keslersui:transition-colors keslersui:focus-visible:outline-none keslersui:focus-visible:ring-1 keslersui:focus-visible:ring-ring keslersui:disabled:pointer-events-none keslersui:disabled:opacity-50 [&_svg]:keslersui:pointer-events-none [&_svg]:keslersui:size-4 [&_svg]:keslersui:shrink-0",
  {
    variants: {
      variant: {
        default:
          "keslersui:bg-primary keslersui:text-primary-foreground keslersui:shadow keslersui:hover:bg-primary/90",
        destructive:
          "keslersui:bg-destructive keslersui:text-destructive-foreground keslersui:shadow-sm keslersui:hover:bg-destructive/90",
        outline:
          "keslersui:border keslersui:border-input keslersui:bg-background keslersui:shadow-sm keslersui:hover:bg-accent keslersui:hover:text-accent-foreground",
        secondary:
          "keslersui:bg-secondary keslersui:text-secondary-foreground keslersui:shadow-sm keslersui:hover:bg-secondary/80",
        ghost:
          "keslersui:hover:bg-accent keslersui:hover:text-accent-foreground",
        link: "keslersui:text-primary keslersui:underline-offset-4 keslersui:hover:underline",
      },
      size: {
        default: "keslersui:h-9 keslersui:px-4 keslersui:py-2",
        sm: "keslersui:h-8 keslersui:rounded-md keslersui:px-3 keslersui:text-xs",
        lg: "keslersui:h-10 keslersui:rounded-md keslersui:px-8",
        icon: "keslersui:h-9 keslersui:w-9",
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
        className={cn(
          "keslers-ui",
          buttonVariants({ variant, size, className }),
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
