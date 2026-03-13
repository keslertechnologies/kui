// src/components/layout/Header.tsx
"use client";

import { useState } from "react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/custom/sheet";
import { Menu, X } from "lucide-react";
import { cn, scrollToSection } from "@/lib/utils";
import { useUIConfig, type LinkComponent } from "@/providers/UIProvider";

interface NavItem {
  label: string;
  href: string;
  /** Optional — mostly useful if you later mix hash & path-based nav */
  isScrollTarget?: boolean;
}

interface HeaderProps {
  navItems?: NavItem[];
  /** Optional override for the Link component used for navigation */
  Link?: LinkComponent;
}

export function Header({ navItems = [], Link: LocalLink }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const { linkComponent: GlobalLink } = useUIConfig();
  const Link = LocalLink ?? GlobalLink;

  const NavLinks = ({ mobile = false }: { mobile?: boolean }) => {
    const linkClass = mobile
      ? cn(
          "kui:w-full kui:text-left kui:justify-start", // Ensures content starts from left edge
          "kui:text-3xl kui:md:text-4xl",
          "kui:font-ddin kui:font-medium kui:tracking-wider",
          "kui:text-foreground kui:hover:kui:text-primary",
          "kui:transition-colors kui:duration-300",
          "kui:py-4 kui:px-4 kui:rounded-lg",
          "kui:hover:kui:bg-muted/30",
          "kui:focus:kui:outline-none kui:focus:kui:ring-2 kui:focus:kui:ring-ring",
        )
      : cn(
          navigationMenuTriggerStyle(),
          "data-[active]:kui:bg-muted/50 data-[active]:kui:text-foreground",
        );

    const items = navItems.map((item) => {
      const isExternalLike =
        item.href.startsWith("http") || item.href.startsWith("mailto:");
      const isHash = item.href.startsWith("#");

      if (isExternalLike) {
        console.warn(
          `External-like href detected but not supported: ${item.href}`,
        );
      }

      const content = (
        <span className="kui:font-ddin kui:text-1xl">{item.label}</span>
      );

      return (
        <NavigationMenuItem key={item.href} className="kui:w-full">
          {" "}
          {/* Full width per item */}
          {isHash || item.isScrollTarget ? (
            <button
              type="button"
              onClick={() => {
                scrollToSection(item.href.slice(1));
                if (mobile) setOpen(false);
              }}
              className={linkClass}
            >
              {content}
            </button>
          ) : (
            <NavigationMenuLink asChild className={linkClass}>
              <Link href={item.href} onClick={() => mobile && setOpen(false)}>
                {content}
              </Link>
            </NavigationMenuLink>
          )}
        </NavigationMenuItem>
      );
    });

    // Mobile needs its own NavigationMenu wrapper to provide context for Radix primitives
    if (mobile) {
      return (
        <NavigationMenu orientation="vertical" className="kui:w-full">
          <NavigationMenuList className="kui:flex kui:flex-col kui:items-stretch kui:gap-12 kui:md:gap-16 kui:w-full">
            {" "}
            {/* stretch + full width */}
            {items}
          </NavigationMenuList>
        </NavigationMenu>
      );
    }

    // Desktop is already wrapped higher in the tree
    return <>{items}</>;
  };

  return (
    <header
      className={
        "kui kui:sticky kui:top-0 kui:z-[60] kui:w-full kui:border-b kui:border-border/20 kui:bg-background/95 kui:backdrop-blur supports-[backdrop-filter]:kui:bg-background/60"
      }
    >
      <div className="kui:container kui:flex kui:h-16 kui:items-center kui:justify-between kui:px-4 kui:md:px-6">
        {/* Logo / Brand */}
        <div
          className="kui:flex kui:items-center kui:gap-1 kui:cursor-pointer kui:group"
          onClick={() => {
            scrollToSection("hero");
            setOpen(false);
          }}
        >
          <h1 className="kui:font-ddin kui:text-xl kui:md:text-2xl kui:font-bold kui:tracking-tight kui:text-foreground">
            KESLER TECHNOLOGIES
          </h1>{" "}
        </div>

        {/* Desktop Navigation */}
        <div className="kui:hidden kui:md:flex kui:items-center kui:gap-6">
          <NavigationMenu>
            <NavigationMenuList className="kui:gap-2 kui:md:gap-6">
              <NavLinks />
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Mobile Menu */}
        <div className="kui:md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Toggle menu"
                className="kui:text-foreground kui:hover:kui:text-primary"
              >
                {open ? (
                  <X className="kui:h-6 kui:w-6" />
                ) : (
                  <Menu className="kui:h-6 kui:w-6" />
                )}
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="kui:w-full sm:kui:w-100 kui:border-l kui:border-border/30 kui:mt-16 kui:p-0 kui:h-[calc(100vh-4rem)]" // ← caps height to viewport minus offset
            >
              <div className="kui:flex kui:h-full kui:flex-col kui:bg-background">
                <div className="kui:flex-1 kui:overflow-y-auto kui:px-8 kui:py-12">
                  <nav className="kui:flex kui:flex-col kui:gap-12 kui:md:gap-16">
                    <NavLinks mobile />
                  </nav>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
