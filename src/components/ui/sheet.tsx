import * as React from "react";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

const Sheet = SheetPrimitive.Root;

const SheetTrigger = SheetPrimitive.Trigger;

const SheetClose = SheetPrimitive.Close;

const SheetPortal = SheetPrimitive.Portal;

const SheetOverlay = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Overlay
    className={cn(
      "keslers-ui keslersui:fixed keslersui:inset-0 keslersui:z-50 keslersui:bg-black/80 keslersui:data-[state=open]:animate-in keslersui:data-[state=closed]:animate-out keslersui:data-[state=closed]:fade-out-0 keslersui:data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
    ref={ref}
  />
));
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName;

const sheetVariants = cva(
  "keslersui:fixed keslersui:z-50 keslersui:gap-4 keslersui:bg-background keslersui:p-6 keslersui:shadow-lg keslersui:transition keslersui:ease-in-out keslersui:data-[state=closed]:duration-300 keslersui:data-[state=open]:duration-500 keslersui:data-[state=open]:animate-in keslersui:data-[state=closed]:animate-out",
  {
    variants: {
      side: {
        top: "keslersui:inset-x-0 keslersui:top-0 keslersui:border-b keslersui:data-[state=closed]:slide-out-to-top keslersui:data-[state=open]:slide-in-from-top",
        bottom:
          "keslersui:inset-x-0 keslersui:bottom-0 keslersui:border-t keslersui:data-[state=closed]:slide-out-to-bottom keslersui:data-[state=open]:slide-in-from-bottom",
        left: "keslersui:inset-y-0 keslersui:left-0 keslersui:h-full keslersui:w-3/4 keslersui:border-r keslersui:data-[state=closed]:slide-out-to-left keslersui:data-[state=open]:slide-in-from-left keslersui:sm:max-w-sm",
        right:
          "keslersui:inset-y-0 keslersui:right-0 keslersui:h-full keslersui:w-3/4 keslersui:border-l keslersui:data-[state=closed]:slide-out-to-right keslersui:data-[state=open]:slide-in-from-right keslersui:sm:max-w-sm",
      },
    },
    defaultVariants: {
      side: "right",
    },
  },
);

interface SheetContentProps
  extends
    React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content>,
    VariantProps<typeof sheetVariants> {}

const SheetContent = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Content>,
  SheetContentProps
>(({ side = "right", className, children, ...props }, ref) => (
  <SheetPortal>
    <SheetOverlay />
    <SheetPrimitive.Content
      ref={ref}
      className={cn("keslers-ui", sheetVariants({ side }), className)}
      {...props}
    >
      <SheetPrimitive.Close className="keslersui:absolute keslersui:right-4 keslersui:top-4 keslersui:rounded-sm keslersui:opacity-70 keslersui:ring-offset-background keslersui:transition-opacity keslersui:hover:opacity-100 keslersui:focus:outline-none keslersui:focus:ring-2 keslersui:focus:ring-ring keslersui:focus:ring-offset-2 keslersui:disabled:pointer-events-none data-[state=open]:keslersui:bg-secondary">
        <X className="keslersui:h-4 keslersui:w-4" />
        <span className="keslersui:sr-only">Close</span>
      </SheetPrimitive.Close>
      {children}
    </SheetPrimitive.Content>
  </SheetPortal>
));
SheetContent.displayName = SheetPrimitive.Content.displayName;

const SheetHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "keslersui:flex keslersui:flex-col keslersui:space-y-2 keslersui:text-center sm:keslersui:text-left",
      className,
    )}
    {...props}
  />
);
SheetHeader.displayName = "SheetHeader";

const SheetFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "keslersui:flex keslersui:flex-col-reverse sm:keslersui:flex-row sm:keslersui:justify-end sm:keslersui:space-x-2",
      className,
    )}
    {...props}
  />
);
SheetFooter.displayName = "SheetFooter";

const SheetTitle = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Title
    ref={ref}
    className={cn(
      "keslersui:text-lg keslersui:font-semibold keslersui:text-foreground",
      className,
    )}
    {...props}
  />
));
SheetTitle.displayName = SheetPrimitive.Title.displayName;

const SheetDescription = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Description
    ref={ref}
    className={cn(
      "keslersui:text-sm keslersui:text-muted-foreground",
      className,
    )}
    {...props}
  />
));
SheetDescription.displayName = SheetPrimitive.Description.displayName;

export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
