import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { SDSMain } from "@skygenesisenterprise/react-sds/sds/layout/SDSMain";
import { SDSPage } from "@skygenesisenterprise/react-sds/sds/layout/SDSPage";
import { SiteHeader } from "@/components/public/header/SiteHeader";
import { SiteFooter } from "@/components/public/footer/SiteFooter";
import { SdsProvider } from "@/components/common/SdsProvider";
import { SkipLinks } from "@/components/common/SdsClient";
import { isSiteLocale } from "@/lib/site-config";

export default async function PublicLocaleLayout({
    children,
    params
}: {
    children: ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    if (!isSiteLocale(locale)) {
        notFound();
    }

    setRequestLocale(locale);
    const messages = await getMessages();
    const t = await getTranslations({ locale });

    return (
        <NextIntlClientProvider locale={locale} messages={messages}>
            <SdsProvider locale={locale}>
                <SDSPage>
                    <SkipLinks
                        links={[
                            { label: t("common.skipLinks.content"), anchor: "#contenu" },
                            { label: t("common.skipLinks.footer"), anchor: "#fr-footer" }
                        ]}
                    />
                    <SiteHeader locale={locale} />
                    <SDSMain id="contenu">{children}</SDSMain>
                    <SiteFooter locale={locale} />
                </SDSPage>
            </SdsProvider>
        </NextIntlClientProvider>
    );
}

