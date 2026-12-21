"use client";

import * as React from "react";
import { MegaMenu } from "@skygenesisenterprise/react-sds/MainNavigation/MegaMenu";
import type { MegaMenuProps } from "@skygenesisenterprise/react-sds/MainNavigation/MegaMenu";
import { useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import {
    mainNavigation,
    type SiteNavColumn,
    type SiteNavGroup,
    type SiteNavLink
} from "@/lib/site-navigation";

const DESKTOP_QUERY = "(min-width: 62rem)";
const CLOSE_DELAY_MS = 300;

function isDesktopViewport(): boolean {
    return typeof window !== "undefined" && window.matchMedia(DESKTOP_QUERY).matches;
}

/** Whether the current pathname corresponds to a navigation href. */
function isNavItemActive(href: string | undefined, pathname: string): boolean {
    if (!href || href.startsWith("http") || href.startsWith("#")) return false;
    const path = href.split(/[?#]/)[0];
    return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
}

/** Link props shared by every navigation link. External links open a new tab. */
function toLinkProps(link: SiteNavLink | { href: string }): {
    href: string;
    target?: string;
    rel?: string;
} {
    const external = "external" in link && link.external === true;
    return external
        ? { href: link.href, target: "_blank", rel: "noopener noreferrer" }
        : { href: link.href };
}

/** Every internal href reachable from a group, to compute its active state. */
function slugify(value: string): string {
    return value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function groupKey(group: SiteNavGroup): string {
    return slugify(group.title);
}

function columnKey(column: SiteNavColumn, index: number): string {
    return column.title ? slugify(column.title) : `column-${index + 1}`;
}

type Translate = (key: string) => string;

function collectGroupHrefs(group: SiteNavGroup): string[] {
    const hrefs: string[] = [];
    if (group.href) hrefs.push(group.href);
    for (const column of group.columns) {
        if (column.href) hrefs.push(column.href);
        for (const link of column.links) hrefs.push(link.href);
    }
    return hrefs;
}

function buildCategories(
    group: SiteNavGroup,
    pathname: string,
    t: Translate
): MegaMenuProps.Category[] {
    const gk = groupKey(group);
    return group.columns
        .map((column, index) => ({ column, index }))
        .filter(({ column }) => column.links.length > 0)
        .map(({ column, index }): MegaMenuProps.Category => {
            const ck = columnKey(column, index);
            const base = `${gk}.columns.${ck}`;
            const links: MegaMenuProps.Link[] = column.links.map(link => {
                const lk = slugify(link.label);
                return {
                    text: t(`${base}.links.${lk}.label`),
                    description: link.description
                        ? t(`${base}.links.${lk}.description`)
                        : undefined,
                    linkProps: toLinkProps(link),
                    isActive: isNavItemActive(link.href, pathname)
                };
            });

            if (column.title && column.href) {
                return {
                    categoryMainLink: {
                        text: t(`${base}.title`),
                        linkProps: toLinkProps({ href: column.href })
                    },
                    links
                };
            }

            return {
                categoryMainText: column.title ? t(`${base}.title`) : "\u00A0",
                links
            };
        });
}

/**
 * Raw header navigation driven only by `mainNavigation` from
 * `lib/site-navigation.ts`.
 *
 * Desktop: one shared mega-menu panel, opened on hover and switched as the
 * pointer moves from tab to tab; leaving the navigation closes it after a
 * short delay. A group with an href and no columns is a direct link (Pricing).
 * Keyboard: Enter/Space toggles a panel, Escape and outside clicks close it.
 * Mobile: the same panels behave as in-page accordions inside the SDS drawer.
 */
export function SiteNavigation() {
    const t = useTranslations("nav");
    const tSite = useTranslations("nav.site");
    const translate: Translate = React.useCallback(key => tSite(key as never), [tSite]);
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

    React.useEffect(() => {
        const didChange = previousPathname.current !== pathname;
        previousPathname.current = pathname;
        cancelClose();
        setOpenKey(null);
        if (didChange) closeMobileDrawer();
    }, [pathname, cancelClose, closeMobileDrawer]);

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
        group: SiteNavGroup
    ) => {
        if (event.pointerType === "touch" || !isDesktopViewport()) return;
        if (group.columns.length > 0) openMenu(group.title);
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
        group: SiteNavGroup
    ) => {
        // Keyboard activation (event.detail === 0) toggles the panel. Pointer click
        // opens the section landing page when the group has one.
        if (isDesktopViewport() && event.detail !== 0 && group.href) {
            event.preventDefault();
            closeMenu();
            router.push(group.href);
            return;
        }
        cancelClose();
        setOpenKey(current => (current === group.title ? null : group.title));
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
                {mainNavigation.map(group => {
                    const hasPanel = group.columns.length > 0;
                    const isActive = collectGroupHrefs(group).some(href =>
                        isNavItemActive(href, pathname)
                    );
                    const isOpen = hasPanel && openKey === group.title;
                    const triggerId = `site-nav-trigger-${group.title.toLowerCase()}`;
                    const panelId = `site-nav-panel-${group.title.toLowerCase()}`;

                    const title = translate(`${groupKey(group)}.title`);

                    if (!hasPanel) {
                        if (!group.href) {
                            return (
                                <li key={group.title} className="fr-nav__item sds-site-nav__item">
                                    <span className="sds-site-nav__trigger">{title}</span>
                                </li>
                            );
                        }

                        return (
                            <li key={group.title} className="fr-nav__item sds-site-nav__item">
                                <Link
                                    href={group.href}
                                    className={[
                                        "sds-site-nav__trigger",
                                        isActive ? "sds-site-nav__trigger--active" : ""
                                    ]
                                        .filter(Boolean)
                                        .join(" ")}
                                    aria-current={isActive ? "page" : undefined}
                                >
                                    <span className="sds-site-nav__label">{title}</span>
                                </Link>
                            </li>
                        );
                    }

                    return (
                        <li
                            key={group.title}
                            className="fr-nav__item sds-site-nav__item"
                            onPointerEnter={event => handleItemPointerEnter(event, group)}
                        >
                            <button
                                type="button"
                                id={triggerId}
                                className={[
                                    "sds-site-nav__trigger",
                                    isActive ? "sds-site-nav__trigger--active" : ""
                                ]
                                    .filter(Boolean)
                                    .join(" ")}
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                aria-haspopup="true"
                                aria-current={isActive ? "page" : undefined}
                                onClick={event => handleTriggerClick(event, group)}
                            >
                                <span className="sds-site-nav__label">{title}</span>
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
                                    categories={buildCategories(group, pathname, translate)}
                                />
                            )}
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
