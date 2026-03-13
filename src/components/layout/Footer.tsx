// src/components/Footer.tsx
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { useUIConfig, type LinkComponent } from "@/providers/UIProvider";

// Assuming Lucide icons – adjust if you ever switch libraries
import { type LucideIcon, ExternalLink } from "lucide-react";

interface LinkItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

interface SocialItem {
  /**
   * Lucide icon component (e.g. Gitlab, Linkedin, Twitter)
   */
  icon: LucideIcon;
  href: string;
  /**
   * Optional override for aria-label (defaults to icon display name if available)
   */
  label?: string;
}

interface FooterProps extends ComponentPropsWithoutRef<"footer"> {
  links?: LinkItem[];
  socials?: SocialItem[];
  /** Optional override for the Link component used for navigation */
  Link?: LinkComponent;
}

export const Footer = forwardRef<HTMLElement, FooterProps>(
  ({ className, links, socials, Link: LocalLink, ...props }, ref) => {
    const { linkComponent: GlobalLink } = useUIConfig();
    const Link = LocalLink ?? GlobalLink;

    return (
      <footer
        ref={ref}
        className={cn(
          "kui kui:bg-background kui:pt-12 kui:pb-8 kui:w-full kui:font-ddin kui:uppercase kui:text-[10px] sm:kui:text-xs",
          className,
        )}
        {...props}
      >
        <div className="kui:container kui:mx-auto kui:px-6 kui:max-w-[1400px]">
          <div className="kui:flex kui:flex-col kui:md:flex-row kui:items-center kui:justify-between kui:gap-6 kui:md:gap-4 kui:text-muted-foreground">
            {/* Social Icons */}
            <div className="kui:flex kui:items-center kui:gap-6 kui:order-1 kui:md:order-2">
              {socials?.map((social) => {
                const IconComp = social.icon;
                return (
                  <a
                    key={social.href}
                    href={social.href}
                    className="kui:hover:kui:text-foreground kui:transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label ?? "Social link"}
                  >
                    <IconComp className="kui:w-4 kui:h-4" />
                  </a>
                );
              })}
            </div>

            {/* Navigation Links */}
            <ul className="kui:flex kui:flex-wrap kui:justify-center kui:items-center kui:gap-6 kui:md:gap-10 kui:order-2 kui:md:order-1 kui:font-medium kui:tracking-widest kui:text-foreground">
              {links?.map((link) => {
                const isExternal =
                  link.isExternal === true ||
                  link.href.startsWith("http") ||
                  link.href.startsWith("//") ||
                  link.href.startsWith("mailto:") ||
                  link.href.startsWith("tel:") ||
                  link.href.startsWith("https:");

                const shouldOpenInNewTab =
                  isExternal && !link.href.startsWith("#");

                const commonClasses =
                  "kui:inline-flex kui:items-center kui:gap-1.5 kui:hover:kui:text-muted-foreground kui:transition-colors";

                const content = (
                  <>
                    <span>{link.label}</span>
                    {shouldOpenInNewTab && (
                      <ExternalLink
                        className="kui:inline-block kui:h-3.5 kui:w-3.5 kui:text-muted-foreground/60"
                        aria-hidden="true" // ← hides from screen readers (icon is purely decorative)
                      />
                    )}
                  </>
                );

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={commonClasses}
                      target={shouldOpenInNewTab ? "_blank" : undefined}
                      rel={
                        shouldOpenInNewTab ? "noopener noreferrer" : undefined
                      }
                    >
                      {content}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Copyright */}
            <div className="kui:order-3 kui:md:order-3 kui:font-medium kui:tracking-widest kui:whitespace-nowrap">
              <a
                href="https://keslertechnologies.com"
                target="_blank"
                rel="noopener noreferrer"
                className="kui:focus-visible:kui:underline kui:outline-none"
              >
                © {new Date().getFullYear()} KESLER TECHNOLOGIES
              </a>
            </div>
          </div>
        </div>
      </footer>
    );
  },
);

Footer.displayName = "Footer";
