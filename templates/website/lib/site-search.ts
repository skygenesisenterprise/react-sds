export type SiteSearchEntry = {
    groupKey: string;
    titleKey: string;
    descriptionKey: string;
    href: string;
};

/** Static, translation-keyed search index for the site pages. */
export const siteSearchEntries: SiteSearchEntry[] = [
    {
        groupKey: "header.nav.products.label",
        titleKey: "meta.pages.products.title",
        descriptionKey: "meta.pages.products.description",
        href: "/products"
    },
    {
        groupKey: "header.nav.solutions.label",
        titleKey: "meta.pages.solutions.title",
        descriptionKey: "meta.pages.solutions.description",
        href: "/solutions"
    },
    {
        groupKey: "header.nav.developers.label",
        titleKey: "meta.pages.developers.title",
        descriptionKey: "meta.pages.developers.description",
        href: "/developers"
    },
    {
        groupKey: "header.nav.news.label",
        titleKey: "meta.pages.news.title",
        descriptionKey: "meta.pages.news.description",
        href: "/news"
    },
    {
        groupKey: "header.nav.about.label",
        titleKey: "meta.pages.about.title",
        descriptionKey: "meta.pages.about.description",
        href: "/about"
    },
    {
        groupKey: "header.nav.contact.label",
        titleKey: "meta.pages.contact.title",
        descriptionKey: "meta.pages.contact.description",
        href: "/contact"
    },
    {
        groupKey: "sitemap.groups.legalTitle",
        titleKey: "legal.pages.terms.title",
        descriptionKey: "legal.pages.terms.description",
        href: "/legal/terms"
    },
    {
        groupKey: "sitemap.groups.legalTitle",
        titleKey: "legal.pages.privacy.title",
        descriptionKey: "legal.pages.privacy.description",
        href: "/legal/privacy"
    },
    {
        groupKey: "sitemap.groups.legalTitle",
        titleKey: "legal.pages.accessibility.title",
        descriptionKey: "legal.pages.accessibility.description",
        href: "/legal/accessibility"
    },
    {
        groupKey: "sitemap.groups.legalTitle",
        titleKey: "legal.pages.cookies.title",
        descriptionKey: "legal.pages.cookies.description",
        href: "/legal/cookies"
    }
];
