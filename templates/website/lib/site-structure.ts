import { siteConfig, type SiteLocale } from "./site-config";

export type NavigationLink = {
    key: string;
    href: string;
    external?: boolean;
};

export type PrimaryNavigationItem =
    | { key: string; href: string; external?: boolean }
    | { key: string; menu: NavigationLink[] }
    | {
          key: string;
          megaMenu: {
              leader: NavigationLink;
              categories: {
                  key: string;
                  href: string;
                  links: NavigationLink[];
              }[];
          };
      };

/**
 * Single source of truth for the public site navigation. Labels live in
 * `messages/*.json`, so adding a route means updating this file and the message
 * catalog only.
 */
export const primaryNavigation: PrimaryNavigationItem[] = [
    {
        key: "products",
        megaMenu: {
            leader: { key: "leader", href: "/products" },
            categories: [
                {
                    key: "platforms",
                    href: "/products#platforms",
                    links: [
                        { key: "cloud", href: "/products#cloud" },
                        { key: "sds", href: "/products#sds" },
                        { key: "identity", href: "/products#identity" }
                    ]
                },
                {
                    key: "operations",
                    href: "/products#operations",
                    links: [
                        { key: "observability", href: "/products#observability" },
                        { key: "workspace", href: "/products#workspace" },
                        { key: "security", href: "/products#security" }
                    ]
                }
            ]
        }
    },
    {
        key: "solutions",
        menu: [
            { key: "cloud", href: "/solutions#cloud" },
            { key: "software", href: "/solutions#software" },
            { key: "cybersecurity", href: "/solutions#cybersecurity" },
            { key: "sovereignty", href: "/solutions#sovereignty" }
        ]
    },
    { key: "developers", href: "/developers" },
    { key: "news", href: "/news" },
    { key: "about", href: "/about" },
    { key: "contact", href: "/contact" }
];

export const footerNavigation: {
    key: string;
    links: NavigationLink[];
}[] = [
    {
        key: "products",
        links: [
            { key: "cloudPlatform", href: "/products#cloud" },
            { key: "reactSds", href: "/products#sds" },
            { key: "identity", href: "/products#identity" },
            { key: "observability", href: "/products#observability" }
        ]
    },
    {
        key: "solutions",
        links: [
            { key: "cloudSolutions", href: "/solutions#cloud" },
            { key: "software", href: "/solutions#software" },
            { key: "cybersecurity", href: "/solutions#cybersecurity" },
            { key: "sovereignty", href: "/solutions#sovereignty" }
        ]
    },
    {
        key: "company",
        links: [
            { key: "about", href: "/about" },
            { key: "news", href: "/news" },
            { key: "contact", href: "/contact" },
            { key: "developers", href: "/developers" }
        ]
    },
    {
        key: "resources",
        links: [
            { key: "documentation", href: "/developers#quickstart" },
            { key: "github", href: siteConfig.githubUrl, external: true },
            { key: "sitemap", href: "/sitemap" },
            { key: "accessibility", href: "/legal/accessibility" }
        ]
    }
];

export const legalSlugs = ["terms", "privacy", "accessibility", "cookies"] as const;
export type LegalSlug = (typeof legalSlugs)[number];

export const legalLinks = {
    terms: "/legal/terms",
    privacy: "/legal/privacy",
    accessibility: "/legal/accessibility",
    cookies: "/legal/cookies",
    sitemap: "/sitemap"
} as const;

export function isExternalHref(href: string): boolean {
    return /^(?:https?:)?\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");
}

/** Prefixes an internal site path with the active locale and keeps hash fragments. */
export function localizeHref(locale: SiteLocale | string, href: string): string {
    if (href === "#" || href.startsWith("#") || isExternalHref(href)) {
        return href;
    }

    const [pathAndQuery, hash = ""] = href.split("#");
    const [path, query = ""] = pathAndQuery.split("?");
    const normalizedPath = path === "/" || path === "" ? "" : `/${path.replace(/^\/+/, "")}`;
    const localized = `/${locale}${normalizedPath}`;

    return `${localized}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`;
}

/** Returns the localized pathname without locale, used for active navigation states. */
export function stripLocale(pathname: string, locale: string): string {
    if (pathname === `/${locale}`) {
        return "/";
    }
    if (pathname.startsWith(`/${locale}/`)) {
        return pathname.slice(locale.length + 1);
    }
    return pathname;
}
