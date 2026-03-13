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
          "keslersui:w-full keslersui:text-left keslersui:justify-start", // Ensures content starts from left edge
          "keslersui:text-3xl keslersui:md:text-4xl",
          "keslersui:font-ddin keslersui:font-medium keslersui:tracking-wider",
          "keslersui:text-foreground keslersui:hover:keslersui:text-primary",
          "keslersui:transition-colors keslersui:duration-300",
          "keslersui:py-4 keslersui:px-4 keslersui:rounded-lg",
          "keslersui:hover:keslersui:bg-muted/30",
          "keslersui:focus:keslersui:outline-none keslersui:focus:keslersui:ring-2 keslersui:focus:keslersui:ring-ring",
        )
      : cn(
          navigationMenuTriggerStyle(),
          "data-[active]:keslersui:bg-muted/50 data-[active]:keslersui:text-foreground",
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
        <span className="keslersui:font-ddin keslersui:text-1xl">
          {item.label}
        </span>
      );

      return (
        <NavigationMenuItem key={item.href} className="keslersui:w-full">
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
        <NavigationMenu orientation="vertical" className="keslersui:w-full">
          <NavigationMenuList className="keslersui:flex keslersui:flex-col keslersui:items-stretch keslersui:gap-12 keslersui:md:gap-16 keslersui:w-full">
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
        "keslers-ui keslersui:sticky keslersui:top-0 keslersui:z-[60] keslersui:w-full keslersui:border-b keslersui:border-border/20 keslersui:bg-background/95 keslersui:backdrop-blur supports-[backdrop-filter]:keslersui:bg-background/60"
      }
    >
      <div className="keslersui:container keslersui:flex keslersui:h-16 keslersui:items-center keslersui:justify-between keslersui:px-4 keslersui:md:px-6">
        {/* Logo / Brand */}
        <div
          className="keslersui:flex keslersui:items-center keslersui:gap-1 keslersui:cursor-pointer keslersui:group"
          onClick={() => {
            scrollToSection("hero");
            setOpen(false);
          }}
        >
          <h1 className="keslersui:font-ddin keslersui:text-xl keslersui:md:text-2xl keslersui:font-bold keslersui:tracking-tight keslersui:text-foreground">
            KESLER TECHNOLOGIES
          </h1>{" "}
        </div>

        {/* Desktop Navigation */}
        <div className="keslersui:hidden keslersui:md:flex keslersui:items-center keslersui:gap-6">
          <NavigationMenu>
            <NavigationMenuList className="keslersui:gap-2 keslersui:md:gap-6">
              <NavLinks />
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Mobile Menu */}
        <div className="keslersui:md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Toggle menu"
                className="keslersui:text-foreground keslersui:hover:keslersui:text-primary"
              >
                {open ? (
                  <X className="keslersui:h-6 keslersui:w-6" />
                ) : (
                  <Menu className="keslersui:h-6 keslersui:w-6" />
                )}
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="keslersui:w-full sm:keslersui:w-100 keslersui:border-l keslersui:border-border/30 keslersui:mt-16 keslersui:p-0 keslersui:h-[calc(100vh-4rem)]" // ← caps height to viewport minus offset
            >
              <div className="keslersui:flex keslersui:h-full keslersui:flex-col keslersui:bg-background">
                <div className="keslersui:flex-1 keslersui:overflow-y-auto keslersui:px-8 keslersui:py-12">
                  <nav className="keslersui:flex keslersui:flex-col keslersui:gap-12 keslersui:md:gap-16">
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
