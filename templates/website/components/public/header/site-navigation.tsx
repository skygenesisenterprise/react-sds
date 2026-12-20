"use client";

import * as React from "react";
import { MegaMenu } from "@skygenesisenterprise/react-sds/MainNavigation/MegaMenu";
import type { MegaMenuProps } from "@skygenesisenterprise/react-sds/MainNavigation/MegaMenu";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import {
  legalPaths,
  primaryNavigation,
  type NavigationSection,
} from "@/lib/site-structure";

const DESKTOP_QUERY = "(min-width: 62rem)";
const CLOSE_DELAY_MS = 300;

function isDesktopViewport(): boolean {
  return typeof window !== "undefined" && window.matchMedia(DESKTOP_QUERY).matches;
}

/** Whether the current pathname corresponds to a navigation href. */
function isNavItemActive(href: string, pathname: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Collect every href reachable from a section so its tab stays active when the
 * visitor is on a child page, even outside the parent path tree.
 */
function collectChildHrefs(section: NavigationSection): string[] {
  const hrefs: string[] = [section.leader.link.href];
  for (const item of section.primaryItems) {
    hrefs.push(item.href);
    for (const link of item.links) hrefs.push(link.href);
  }
  return hrefs;
}

/**
 * Template header navigation, aligned on the public website pattern:
 *  - desktop: one shared open panel, opening on hover and switching as the
 *    pointer moves from tab to tab; leaving the navigation closes it after a
 *    short delay; a click on a tab goes to its section landing page;
 *  - keyboard: Enter/Space toggles a panel, Escape and outside clicks close it;
 *  - mobile: the same panels behave as in-page accordions inside the SDS
 *    mobile drawer.
 */
export function SiteNavigation() {
  const t = useTranslations("nav");
  const tPrimaryNav = useTranslations("nav.primary");
  const tNavPanel = useTranslations("nav.panel");
  const tFooterBottom = useTranslations("footer.bottom");
  const pathname = usePathname();
  const router = useRouter();

  const navRef = React.useRef<HTMLElement>(null);
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const previousPathname = React.useRef(pathname);
  const [openKey, setOpenKey] = React.useState<string | null>(null);

  const cancelClose = React.useCallback(() => {
    if (closeTimer.current !== null) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const closeMenu = React.useCallback(() => {
    cancelClose();
    setOpenKey(null);
  }, [cancelClose]);

  const openMenu = React.useCallback(
    (key: string) => {
      cancelClose();
      setOpenKey(key);
    },
    [cancelClose]
  );

  const scheduleClose = React.useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      closeTimer.current = null;
      setOpenKey(null);
    }, CLOSE_DELAY_MS);
  }, [cancelClose]);

  /** Close the SDS mobile drawer once a destination is chosen. */
  const closeMobileDrawer = React.useCallback(() => {
    if (isDesktopViewport()) return;
    const header = navRef.current?.closest(".fr-header");
    const closeButton = header?.querySelector<HTMLButtonElement>(
      ".fr-header__menu .fr-container > .fr-btn--close"
    );
    closeButton?.click();
  }, []);

  React.useEffect(() => {
    return () => cancelClose();
  }, [cancelClose]);

  // Close any open panel after client-side navigation, as the website does.
  React.useEffect(() => {
    const didChange = previousPathname.current !== pathname;
    previousPathname.current = pathname;
    cancelClose();
    setOpenKey(null);
    if (didChange) closeMobileDrawer();
  }, [pathname, cancelClose, closeMobileDrawer]);

  // Close on outside pointer press and on Escape.
  React.useEffect(() => {
    if (openKey === null) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (navRef.current?.contains(event.target)) return;
      closeMenu();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openKey, closeMenu]);

  const handleNavPointerEnter = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch" || !isDesktopViewport()) return;
    cancelClose();
  };

  const handleNavPointerLeave = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch" || !isDesktopViewport()) return;
    scheduleClose();
  };

  const handleItemPointerEnter = (
    event: React.PointerEvent<HTMLLIElement>,
    section: NavigationSection
  ) => {
    if (event.pointerType === "touch" || !isDesktopViewport()) return;
    openMenu(section.labelKey);
  };

  const handleNavClickCapture = (event: React.MouseEvent<HTMLElement>) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest("a") === null) return;
    closeMenu();
    closeMobileDrawer();
  };

  const handleTriggerClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    section: NavigationSection
  ) => {
    // Pointer click on desktop opens the section landing page, like the
    // website. Keyboard activation (event.detail === 0) toggles the panel so
    // its links stay reachable without a pointer.
    if (isDesktopViewport() && event.detail !== 0) {
      event.preventDefault();
      closeMenu();
      router.push(section.href);
      return;
    }
    cancelClose();
    setOpenKey((current) => (current === section.labelKey ? null : section.labelKey));
  };

  return (
    <nav
      ref={navRef}
      className="fr-nav sds-site-nav"
      aria-label={t("mainLabel")}
      onPointerEnter={handleNavPointerEnter}
      onPointerLeave={handleNavPointerLeave}
      onClickCapture={handleNavClickCapture}
    >
      <ul className="fr-nav__list sds-site-nav__list">
        {primaryNavigation.map((section) => {
          const childHrefs = collectChildHrefs(section);
          const isActive =
            isNavItemActive(section.href, pathname) ||
            childHrefs.some((href) => isNavItemActive(href, pathname));
          const isOpen = openKey === section.labelKey;
          const triggerId = `site-nav-trigger-${section.labelKey}`;
          const panelId = `site-nav-panel-${section.labelKey}`;

          const sectionTitle = tPrimaryNav(section.labelKey);

          const categories: MegaMenuProps.Category[] = section.primaryItems.map(
            (item): MegaMenuProps.Category => {
              const themeTitle = tNavPanel(item.labelKey);
              return {
                categoryMainLink: {
                  text: themeTitle,
                  linkProps: { href: item.href },
                },
                links: item.links.map((link) => ({
                  text: tNavPanel(link.labelKey),
                  description: t("linkDescription", {
                    section: sectionTitle,
                    theme: themeTitle,
                  }),
                  linkProps: { href: link.href },
                  isActive: isNavItemActive(link.href, pathname),
                })),
              };
            }
          );

          const leader: MegaMenuProps.Leader = {
            title: tNavPanel(section.leader.titleKey),
            paragraph: tNavPanel(section.leader.paragraphKey),
            link: {
              text: tNavPanel(section.leader.link.labelKey),
              linkProps: { href: section.leader.link.href },
            },
          };

          const footerLinks: MegaMenuProps.FooterLink[] = [
            { text: tFooterBottom("contact"), linkProps: { href: "/contact" } },
            {
              text: tFooterBottom("planDuPortail"),
              linkProps: { href: legalPaths.sitemap },
            },
            {
              text: tFooterBottom("documentsOpposables"),
              linkProps: { href: "/documents-opposables" },
            },
            {
              text: tFooterBottom("privacy"),
              linkProps: { href: legalPaths.privacy },
            },
          ];

          return (
            <li
              key={section.labelKey}
              className="fr-nav__item sds-site-nav__item"
              onPointerEnter={(event) => handleItemPointerEnter(event, section)}
            >
              <button
                type="button"
                id={triggerId}
                className={[
                  "sds-site-nav__trigger",
                  isActive ? "sds-site-nav__trigger--active" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-expanded={isOpen}
                aria-controls={panelId}
                aria-haspopup="true"
                aria-current={isActive ? "page" : undefined}
                onClick={(event) => handleTriggerClick(event, section)}
              >
                <span className="sds-site-nav__label">{tPrimaryNav(section.labelKey)}</span>
                <svg
                  className="sds-site-nav__caret"
                  viewBox="0 0 256 256"
                  width="12"
                  height="12"
                  fill="currentColor"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M181.66,170.34a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-48-48a8,8,0,0,1,11.32-11.32L128,212.69l42.34-42.35A8,8,0,0,1,181.66,170.34Zm-96-84.68L128,43.31l42.34,42.35a8,8,0,0,0,11.32-11.32l-48-48a8,8,0,0,0-11.32,0l-48,48a8,8,0,0,0,11.32,11.32A8,8,0,0,0,85.66,85.66Z" />
                </svg>
              </button>
              {isOpen && (
                <MegaMenu
                  id={panelId}
                  classes={{ root: "sds-site-nav__panel" }}
                  leader={leader}
                  categories={categories}
                  footerLinks={footerLinks}
                />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
