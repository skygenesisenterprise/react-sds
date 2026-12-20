import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SDSContainer } from "@skygenesisenterprise/react-sds/sds/layout/SDSContainer";
import { SDSSection } from "@skygenesisenterprise/react-sds/sds/layout/SDSSection";
import { SDSStack } from "@skygenesisenterprise/react-sds/sds/layout/SDSStack";
import { SDSLinkList } from "@skygenesisenterprise/react-sds/sds/content/SDSLinkList";
import { PageIntro } from "@/components/public/content/PageIntro";
import { isSiteLocale } from "@/lib/site-config";
import {
    isExternalHref,
    legalLinks,
    legalSlugs,
    localizeHref,
    primaryNavigation,
    type NavigationLink
} from "@/lib/site-structure";
import { getPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    return getPageMetadata(locale, "sitemap", "/sitemap");
}

function collectLinks(locale: string): { labelKey: string; link: NavigationLink }[] {
    void locale;
    return primaryNavigation.flatMap(item => {
        if ("href" in item) {
            return [
                {
                    labelKey: `header.nav.${item.key}.label`,
                    link: { key: item.key, href: item.href, external: item.external }
                }
            ];
        }
        if ("menu" in item) {
            return item.menu.map(link => ({
                labelKey: `header.nav.${item.key}.links.${link.key}`,
                link
            }));
        }
        return [
            {
                labelKey: `header.nav.${item.key}.label`,
                link: item.megaMenu.leader
            },
            ...item.megaMenu.categories.flatMap(category =>
                category.links.map(link => ({
                    labelKey: `header.nav.${item.key}.links.${link.key}`,
                    link
                }))
            )
        ];
    });
}

export default async function SitemapPage({
    params
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    if (!isSiteLocale(locale)) {
        notFound();
    }
    setRequestLocale(locale);

    const t = await getTranslations({ locale });
    const links = collectLinks(locale).map(({ labelKey, link }) => ({
        label: t(labelKey),
        href: link.external ? link.href : localizeHref(locale, link.href),
        description: isExternalHref(link.href) ? t("common.newWindow") : undefined
    }));
    const legalItems = legalSlugs.map(slug => ({
        label: t(`legal.pages.${slug}.title`),
        href: localizeHref(locale, legalLinks[slug]),
        description: t(`legal.pages.${slug}.description`)
    }));

    return (
        <>
            <PageIntro
                kicker={t("sitemap.hero.kicker")}
                title={t("sitemap.hero.title")}
                subtitle={t("sitemap.hero.subtitle")}
                breadcrumb={[
                    { label: t("common.home"), href: localizeHref(locale, "/") },
                    { label: t("sitemap.hero.kicker") }
                ]}
            />

            <SDSSection>
                <SDSContainer>
                    <div className="fr-grid-row fr-grid-row--gutters">
                        <div className="fr-col-12 fr-col-md-7">
                            <SDSStack gap={5}>
                                <SDSLinkList
                                    title={t("sitemap.groups.primary")}
                                    items={links}
                                />
                            </SDSStack>
                        </div>
                        <div className="fr-col-12 fr-col-md-5">
                            <SDSStack gap={5}>
                                <SDSLinkList
                                    title={t("sitemap.groups.legalTitle")}
                                    items={legalItems}
                                />
                            </SDSStack>
                        </div>
                    </div>
                </SDSContainer>
            </SDSSection>
        </>
    );
}
