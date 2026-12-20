import type { Metadata } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";
import "@skygenesisenterprise/react-sds/main.css";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
    title: {
        default: `${siteConfig.name} — Cloud souverain et plateformes numériques`,
        template: `%s | ${siteConfig.name}`
    },
    description: siteConfig.description,
    applicationName: siteConfig.name,
    icons: {
        icon: "/brand/favicon.svg"
    }
};

export default async function RootLayout({ children }: { children: ReactNode }) {
    const requestHeaders = await headers();
    const locale = requestHeaders.get("x-sds-locale") === "en" ? "en" : "fr";

    return (
        <html lang={locale} suppressHydrationWarning>
            <body>{children}</body>
        </html>
    );
}
