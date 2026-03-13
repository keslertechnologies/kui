import * as React from "react";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

const NavigationMenu = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Root
    ref={ref}
    className={cn(
      "keslers-ui keslersui:relative keslersui:z-10 keslersui:flex keslersui:max-w-max keslersui:flex-1 keslersui:items-center keslersui:justify-center",
      className,
    )}
    {...props}
  >
    {children}
    <NavigationMenuViewport />
  </NavigationMenuPrimitive.Root>
));
NavigationMenu.displayName = NavigationMenuPrimitive.Root.displayName;

const NavigationMenuList = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.List>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.List
    ref={ref}
    className={cn(
      "keslersui:group keslersui:flex keslersui:flex-1 keslersui:list-none keslersui:items-center keslersui:justify-center keslersui:space-x-1",
      className,
    )}
    {...props}
  />
));
NavigationMenuList.displayName = NavigationMenuPrimitive.List.displayName;

const NavigationMenuItem = NavigationMenuPrimitive.Item;

const navigationMenuTriggerStyle = cva(
  "keslersui:group keslersui:inline-flex keslersui:h-9 keslersui:w-max keslersui:items-center keslersui:justify-center keslersui:rounded-md keslersui:bg-background keslersui:px-4 keslersui:py-2 keslersui:text-sm keslersui:font-medium keslersui:transition-colors keslersui:hover:bg-accent keslersui:hover:text-accent-foreground keslersui:focus:bg-accent keslersui:focus:text-accent-foreground keslersui:focus:outline-none keslersui:disabled:pointer-events-none keslersui:disabled:opacity-50 data-[state=open]:keslersui:text-accent-foreground data-[state=open]:keslersui:bg-accent/50 data-[state=open]:keslersui:hover:bg-accent data-[state=open]:keslersui:focus:bg-accent",
);

const NavigationMenuTrigger = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Trigger
    ref={ref}
    className={cn(navigationMenuTriggerStyle(), "keslersui:group", className)}
    {...props}
  >
    {children}{" "}
    <ChevronDown
      className="keslersui:relative keslersui:top-[1px] keslersui:ml-1 keslersui:h-3 keslersui:w-3 keslersui:transition keslersui:duration-300 group-data-[state=open]:keslersui:rotate-180"
      aria-hidden="true"
    />
  </NavigationMenuPrimitive.Trigger>
));
NavigationMenuTrigger.displayName = NavigationMenuPrimitive.Trigger.displayName;

const NavigationMenuContent = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Content
    ref={ref}
    className={cn(
      "keslersui:left-0 keslersui:top-0 keslersui:w-full data-[motion^=from-]:keslersui:animate-in data-[motion^=to-]:keslersui:animate-out data-[motion^=from-]:keslersui:fade-in data-[motion^=to-]:keslersui:fade-out data-[motion=from-end]:keslersui:slide-in-from-right-52 data-[motion=from-start]:keslersui:slide-in-from-left-52 data-[motion=to-end]:keslersui:slide-out-to-right-52 data-[motion=to-start]:keslersui:slide-out-to-left-52 keslersui:md:absolute keslersui:md:w-auto",
      className,
    )}
    {...props}
  />
));
NavigationMenuContent.displayName = NavigationMenuPrimitive.Content.displayName;

const NavigationMenuLink = NavigationMenuPrimitive.Link;

const NavigationMenuViewport = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Viewport>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <div
    className={cn(
      "keslers-ui keslersui:absolute keslersui:left-0 keslersui:top-full keslersui:flex keslersui:justify-center",
    )}
  >
    <NavigationMenuPrimitive.Viewport
      className={cn(
        "keslersui:origin-top-center keslersui:relative keslersui:mt-1.5 keslersui:h-[var(--radix-navigation-menu-viewport-height)] keslersui:w-full keslersui:overflow-hidden keslersui:rounded-md keslersui:border keslersui:bg-popover keslersui:text-popover-foreground keslersui:shadow data-[state=open]:keslersui:animate-in data-[state=closed]:keslersui:animate-out data-[state=closed]:keslersui:zoom-out-95 data-[state=open]:keslersui:zoom-in-90 keslersui:md:w-[var(--radix-navigation-menu-viewport-width)]",
        className,
      )}
      ref={ref}
      {...props}
    />
  </div>
));
NavigationMenuViewport.displayName =
  NavigationMenuPrimitive.Viewport.displayName;

const NavigationMenuIndicator = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Indicator>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Indicator>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Indicator
    ref={ref}
    className={cn(
      "keslersui:top-full keslersui:z-[1] keslersui:flex keslersui:h-1.5 keslersui:items-end keslersui:justify-center keslersui:overflow-hidden data-[state=visible]:keslersui:animate-in data-[state=hidden]:keslersui:animate-out data-[state=hidden]:keslersui:fade-out data-[state=visible]:keslersui:fade-in",
      className,
    )}
    {...props}
  >
    <div className="keslersui:relative keslersui:top-[60%] keslersui:h-2 keslersui:w-2 keslersui:rotate-45 keslersui:rounded-tl-sm keslersui:bg-border keslersui:shadow-md" />
  </NavigationMenuPrimitive.Indicator>
));
NavigationMenuIndicator.displayName =
  NavigationMenuPrimitive.Indicator.displayName;

export {
  navigationMenuTriggerStyle,
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
};
