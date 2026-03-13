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
          "keslers-ui keslersui:bg-background keslersui:pt-12 keslersui:pb-8 keslersui:w-full keslersui:font-ddin keslersui:uppercase keslersui:text-[10px] sm:keslersui:text-xs",
          className,
        )}
        {...props}
      >
        <div className="keslersui:container keslersui:mx-auto keslersui:px-6 keslersui:max-w-[1400px]">
          <div className="keslersui:flex keslersui:flex-col md:keslersui:flex-row keslersui:items-center keslersui:justify-between keslersui:gap-6 md:keslersui:gap-4 keslersui:text-muted-foreground">
            {/* Social Icons */}
            <div className="keslersui:flex keslersui:items-center keslersui:gap-6 keslersui:order-3 md:keslersui:order-1">
              {socials?.map((social) => {
                const IconComp = social.icon;
                return (
                  <a
                    key={social.href}
                    href={social.href}
                    className="keslersui:hover:keslersui:text-foreground keslersui:transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label ?? "Social link"}
                  >
                    <IconComp className="keslersui:w-4 keslersui:h-4" />
                  </a>
                );
              })}
            </div>

            {/* Navigation Links */}
            <ul className="keslersui:flex keslersui:flex-wrap keslersui:justify-center keslersui:items-center keslersui:gap-6 md:keslersui:gap-10 keslersui:order-1 md:keslersui:order-2 keslersui:font-medium keslersui:tracking-widest keslersui:text-foreground">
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
                  "keslersui:inline-flex keslersui:items-center keslersui:gap-1.5 keslersui:hover:keslersui:text-muted-foreground keslersui:transition-colors";

                const content = (
                  <>
                    <span>{link.label}</span>
                    {shouldOpenInNewTab && (
                      <ExternalLink
                        className="keslersui:inline-block keslersui:h-3.5 keslersui:w-3.5 keslersui:text-muted-foreground/60"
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
            <div className="keslersui:order-2 md:keslersui:order-3 keslersui:font-medium keslersui:tracking-widest keslersui:whitespace-nowrap">
              <a
                href="https://keslertechnologies.com"
                target="_blank"
                rel="noopener noreferrer"
                className="keslersui:focus-visible:keslersui:underline keslersui:outline-none"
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
