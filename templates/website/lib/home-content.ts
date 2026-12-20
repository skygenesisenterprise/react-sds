export type ProductCategory = "platforms" | "operations";

export type Product = {
    id: string;
    category: ProductCategory;
    iconId: string;
    badge: "core" | "new" | "beta";
};

export const productCategories: ProductCategory[] = ["platforms", "operations"];

export const productCatalog: Product[] = [
    { id: "cloud", category: "platforms", iconId: "fr-icon-cloud-line", badge: "core" },
    { id: "sds", category: "platforms", iconId: "fr-icon-code-s-slash-line", badge: "new" },
    { id: "identity", category: "platforms", iconId: "fr-icon-lock-line", badge: "core" },
    {
        id: "observability",
        category: "operations",
        iconId: "fr-icon-line-chart-line",
        badge: "core"
    },
    { id: "workspace", category: "operations", iconId: "fr-icon-team-line", badge: "beta" },
    { id: "security", category: "operations", iconId: "fr-icon-shield-check-line", badge: "new" }
];

export const homeProductIds = ["cloud", "sds", "identity"] as const;

export const homeEditorial = {
    feature: { id: "platform", href: "/solutions#cloud" },
    secondary: [
        { id: "security", href: "/solutions#cybersecurity" },
        { id: "sovereignty", href: "/solutions#sovereignty" }
    ]
} as const;

export const solutionSections = [
    { id: "cloud", iconId: "fr-icon-cloud-line" },
    { id: "software", iconId: "fr-icon-code-s-slash-line" },
    { id: "cybersecurity", iconId: "fr-icon-shield-check-line" },
    { id: "sovereignty", iconId: "fr-icon-building-line" }
] as const;

export const newsArticles = [
    {
        slug: "sovereign-cloud-2026",
        image: "/media/news-cloud.svg"
    },
    {
        slug: "react-sds-1-1",
        image: "/media/news-sds.svg"
    },
    {
        slug: "sovereignty-report",
        image: "/media/news-sovereignty.svg"
    },
    {
        slug: "developer-academy",
        image: "/media/news-academy.svg"
    }
] as const;

export type NewsSlug = (typeof newsArticles)[number]["slug"];
