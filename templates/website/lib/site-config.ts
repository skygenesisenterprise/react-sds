export const siteConfig = {
    name: "Sky Genesis Enterprise",
    shortName: "Sky Genesis",
    description:
        "Sky Genesis Enterprise builds sovereign cloud infrastructure, software platforms and design systems for public and private organizations.",
    locales: ["fr", "en"] as const,
    defaultLocale: "fr",
    logoUrl: "/brand/sky-genesis.svg",
    githubUrl: "https://github.com/skygenesisenterprise/react-sds",
    organizationUrl: "https://github.com/skygenesisenterprise"
} as const;

export type SiteLocale = (typeof siteConfig.locales)[number];

export function isSiteLocale(value: string): value is SiteLocale {
    return (siteConfig.locales as readonly string[]).includes(value);
}
