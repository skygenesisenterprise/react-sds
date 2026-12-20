import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SDSContainer } from "@skygenesisenterprise/react-sds/sds/layout/SDSContainer";
import { SDSSection } from "@skygenesisenterprise/react-sds/sds/layout/SDSSection";
import { SDSLinkList } from "@skygenesisenterprise/react-sds/sds/content/SDSLinkList";
import { PageIntro } from "@components/public/content/PageIntro";
import { isSiteLocale, siteConfig } from "@/lib/site-config";
import { localizeHref } from "@/lib/site-structure";
import { siteSearchEntries } from "@/lib/site-search";

export const metadata: Metadata = {
    title: "Recherche",
    description: `Rechercher une page sur le site ${siteConfig.name}.`
};

export default async function SearchPage({
    params,
    searchParams
}: {
    params: Promise<{ locale: string }>;
    searchParams: Promise<{ q?: string | string[] }>;
}) {
    const { locale } = await params;
    if (!isSiteLocale(locale)) {
        notFound();
    }
    setRequestLocale(locale);

    const t = await getTranslations({ locale });
    const rawQuery = (await searchParams).q;
    const query = (Array.isArray(rawQuery) ? rawQuery[0] : rawQuery ?? "").trim();
    const term = query.toLowerCase();

    const entries = siteSearchEntries
        .map(entry => ({
            label: t(entry.titleKey),
            description: t(entry.descriptionKey),
            group: t(entry.groupKey),
            href: localizeHref(locale, entry.href)
        }))
        .filter(entry => {
            if (term === "") {
                return true;
            }
            return `${entry.label} ${entry.description} ${entry.group}`
                .toLowerCase()
                .includes(term);
        });

    return (
        <>
            <PageIntro
                kicker={t("search.kicker")}
                title={t("search.title")}
                subtitle={
                    query === "" ? t("search.subtitle") : t("search.resultsFor", { query })
                }
                breadcrumb={[
                    { label: t("common.home"), href: localizeHref(locale, "/") },
                    { label: t("search.title") }
                ]}
            />
            <SDSSection>
                <SDSContainer size="narrow">
                    {entries.length === 0 ? (
                        <p>{t("search.empty")}</p>
                    ) : (
                        <SDSLinkList
                            items={entries.map(entry => ({
                                label: entry.label,
                                description: `${entry.group} — ${entry.description}`,
                                href: entry.href
                            }))}
                        />
                    )}
                </SDSContainer>
            </SDSSection>
        </>
    );
}
