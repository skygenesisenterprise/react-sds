import { RootProvider } from "fumadocs-ui/provider/next";
import "./global.css";
import SearchDialog from "@/components/SearchDialog";
import { SdsTraffic } from "@/components/SdsTraffic";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({
    subsets: ["latin"]
});

export const metadata: Metadata = {
    metadataBase: new URL(
        process.env.NEXT_PUBLIC_APP_URL || "https://github.com/skygenesisenterprise/react-sds"
    ),
    title: {
        default: "SDS React Documentation",
        template: "%s | SDS React Documentation"
    },
    description: "Documentation for the Sky Design System React toolkit by Sky Genesis Enterprise.",
    keywords: [
        "sky design system",
        "sds",
        "react",
        "react native",
        "components",
        "sky genesis enterprise"
    ],
    authors: [{ name: "Sky Genesis Enterprise" }],
    openGraph: {
        title: "SDS React Documentation",
        description: "Sky Design System React toolkit by Sky Genesis Enterprise",
        type: "website"
    }
};

export default function Layout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className={inter.className} suppressHydrationWarning>
            <body className="flex flex-col min-h-screen">
                {/* Traffic Manager instrumentation (no-op without the env vars). */}
                <SdsTraffic />
                <RootProvider
                    search={{
                        SearchDialog
                    }}
                >
                    {children}
                </RootProvider>
            </body>
        </html>
    );
}
