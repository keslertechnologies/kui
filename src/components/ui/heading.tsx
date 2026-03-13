import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const headingVariants = cva(
  "kui:font-bold kui:tracking-tight kui:text-foreground",
  {
    variants: {
      size: {
        h1: "kui:text-4xl! kui:md:kui:text-5xl! kui:lg:kui:text-6xl!",
        h2: "kui:text-3xl! kui:md:kui:text-4xl!",
        h3: "kui:text-2xl! kui:md:kui:text-3xl!",
        h4: "kui:text-xl! kui:md:kui:text-2xl!",
        h5: "kui:text-lg! kui:md:kui:text-xl!",
        h6: "kui:text-base! kui:md:kui:text-lg!",
      },
    },
    defaultVariants: {
      size: "h1",
    },
  },
);

export interface HeadingProps
  extends
    React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof headingVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, size, as: Tag = "h1", ...props }, ref) => {
    return (
      <Tag
        className={cn(headingVariants({ size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Heading.displayName = "Heading";

export { Heading, headingVariants };
