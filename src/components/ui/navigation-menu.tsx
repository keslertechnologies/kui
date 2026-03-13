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
      "kui kui:relative kui:z-10 kui:flex kui:max-w-max kui:flex-1 kui:items-center kui:justify-center",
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
      "kui:group kui:flex kui:flex-1 kui:list-none kui:items-center kui:justify-center kui:space-x-1",
      className,
    )}
    {...props}
  />
));
NavigationMenuList.displayName = NavigationMenuPrimitive.List.displayName;

const NavigationMenuItem = NavigationMenuPrimitive.Item;

const navigationMenuTriggerStyle = cva(
  "kui:group kui:inline-flex kui:h-9 kui:w-max kui:items-center kui:justify-center kui:rounded-md kui:bg-background kui:px-4 kui:py-2 kui:text-sm kui:font-medium kui:transition-colors kui:hover:bg-accent kui:hover:text-accent-foreground kui:focus:bg-accent kui:focus:text-accent-foreground kui:focus:outline-none kui:disabled:pointer-events-none kui:disabled:opacity-50 data-[state=open]:kui:text-accent-foreground data-[state=open]:kui:bg-accent/50 data-[state=open]:kui:hover:bg-accent data-[state=open]:kui:focus:bg-accent",
);

const NavigationMenuTrigger = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Trigger
    ref={ref}
    className={cn(navigationMenuTriggerStyle(), "kui:group", className)}
    {...props}
  >
    {children}{" "}
    <ChevronDown
      className="kui:relative kui:top-[1px] kui:ml-1 kui:h-3 kui:w-3 kui:transition kui:duration-300 group-data-[state=open]:kui:rotate-180"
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
      "kui:left-0 kui:top-0 kui:w-full kui:data-[motion^=from-]:animate-in kui:data-[motion^=to-]:animate-out kui:data-[motion^=from-]:fade-in kui:data-[motion^=to-]:fade-out kui:data-[motion=from-end]:slide-in-from-right-52 kui:data-[motion=from-start]:slide-in-from-left-52 kui:data-[motion=to-end]:slide-out-to-right-52 kui:data-[motion=to-start]:slide-out-to-left-52 kui:md:absolute kui:md:w-auto",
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
      "kui kui:absolute kui:left-0 kui:top-full kui:flex kui:justify-center",
    )}
  >
    <NavigationMenuPrimitive.Viewport
      className={cn(
        "kui:origin-top-center kui:relative kui:mt-1.5 kui:h-[var(--radix-navigation-menu-viewport-height)] kui:w-full kui:overflow-hidden kui:rounded-md kui:border kui:bg-popover kui:text-popover-foreground kui:shadow kui:data-[state=open]:animate-in kui:data-[state=closed]:animate-out kui:data-[state=closed]:zoom-out-95 kui:data-[state=open]:zoom-in-90 kui:md:w-[var(--radix-navigation-menu-viewport-width)]",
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
      "kui:top-full kui:z-[1] kui:flex kui:h-1.5 kui:items-end kui:justify-center kui:overflow-hidden kui:data-[state=visible]:animate-in kui:data-[state=hidden]:animate-out kui:data-[state=hidden]:fade-out kui:data-[state=visible]:fade-in",
      className,
    )}
    {...props}
  >
    <div className="kui:relative kui:top-[60%] kui:h-2 kui:w-2 kui:rotate-45 kui:rounded-tl-sm kui:bg-border kui:shadow-md" />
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
