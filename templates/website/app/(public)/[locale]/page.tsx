import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SDSContainer } from "@skygenesisenterprise/react-sds/sds/layout/SDSContainer";
import { SDSSection } from "@skygenesisenterprise/react-sds/sds/layout/SDSSection";
import { SDSStack } from "@skygenesisenterprise/react-sds/sds/layout/SDSStack";
import { SDSGrid } from "@skygenesisenterprise/react-sds/sds/layout/SDSGrid";
import { SDSCard } from "@skygenesisenterprise/react-sds/sds/content/SDSCard";
import { SDSNewsList } from "@skygenesisenterprise/react-sds/sds/content/SDSNewsList";
import { SDSHeading } from "@skygenesisenterprise/react-sds/sds/typography/SDSHeading";
import { SDSLead } from "@skygenesisenterprise/react-sds/sds/typography/SDSLead";
import { Button, ButtonsGroup } from "@/components/common/SdsClient";
import { HomeHero } from "@/components/public/home/HomeHero";
import {
    homeEditorial,
    homeProductIds,
    newsArticles,
    productCatalog
} from "@/lib/home-content";
import { isSiteLocale } from "@/lib/site-config";
import { localizeHref } from "@/lib/site-structure";
import { getPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    return getPageMetadata(locale, "home");
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    if (!isSiteLocale(locale)) {
        notFound();
    }
    setRequestLocale(locale);

    const t = await getTranslations({ locale });
    const stats = t.raw("home.intro.stats") as { value: string; label: string }[];
    const paragraphs = t.raw("home.intro.paragraphs") as string[];
    const newsItems = newsArticles.slice(0, 3).map(article => ({
        title: t(`news.articles.${article.slug}.title`),
        description: t(`news.articles.${article.slug}.excerpt`),
        date: t(`news.articles.${article.slug}.date`),
        href: localizeHref(locale, `/news/${article.slug}`),
        image: <img src={article.image} alt="" />,
        linkLabel: t("common.readMore")
    }));

    return (
        <>
            <HomeHero
                title={t("home.hero.title")}
                subtitle={t("home.hero.subtitle")}
                primaryLabel={t("home.hero.primary")}
                primaryTitle={t("home.hero.primary")}
                primaryHref={localizeHref(locale, "/products")}
            />

            <SDSSection>
                <SDSContainer>
                    <SDSGrid columns={{ mobile: 1, tablet: 2, desktop: 2 }} gap={8}>
                        <SDSStack gap={4}>
                            <p className="fr-text--sm fr-text--bold fr-mb-0">
                                {t("home.intro.kicker")}
                            </p>
                            <SDSHeading level={2}>{t("home.intro.title")}</SDSHeading>
                            {paragraphs.map(paragraph => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                            <div>
                                <Button
                                    priority="tertiary"
                                    linkProps={{
                                        href: localizeHref(locale, "/about"),
                                        title: t("home.intro.link")
                                    }}
                                >
                                    {t("home.intro.link")}
                                </Button>
                            </div>
                        </SDSStack>
                        <SDSGrid columns={{ mobile: 2, tablet: 2, desktop: 2 }} gap={3}>
                            {stats.map(stat => (
                                <SDSCard
                                    key={stat.label}
                                    tone="subtle"
                                    variant="flat"
                                    title={stat.value}
                                    description={stat.label}
                                />
                            ))}
                        </SDSGrid>
                    </SDSGrid>
                </SDSContainer>
            </SDSSection>

            <SDSSection tone="subtle">
                <SDSContainer>
                    <SDSStack gap={6}>
                        <SDSStack gap={2}>
                            <p className="fr-text--sm fr-text--bold fr-mb-0">
                                {t("home.products.kicker")}
                            </p>
                            <SDSHeading level={2}>{t("home.products.title")}</SDSHeading>
                            <SDSLead>{t("home.products.subtitle")}</SDSLead>
                        </SDSStack>
                        <SDSGrid columns={{ mobile: 1, tablet: 2, desktop: 3 }} gap={5}>
                            {homeProductIds.map(id => {
                                const product = productCatalog.find(item => item.id === id)!;
                                return (
                                    <SDSCard
                                        key={id}
                                        tag={
                                            <>
                                                <i className={product.iconId} aria-hidden="true" />{" "}
                                                {t(`home.products.items.${id}.tag`)}
                                            </>
                                        }
                                        title={t(`home.products.items.${id}.title`)}
                                        description={t(
                                            `home.products.items.${id}.description`
                                        )}
                                        footer={
                                            <Button
                                                priority="tertiary"
                                                linkProps={{
                                                    href: localizeHref(locale, `/products#${id}`),
                                                    title: t(`home.products.items.${id}.link`)
                                                }}
                                            >
                                                {t(`home.products.items.${id}.link`)}
                                            </Button>
                                        }
                                    />
                                );
                            })}
                        </SDSGrid>
                        <div>
                            <Button
                                priority="secondary"
                                linkProps={{
                                    href: localizeHref(locale, "/products"),
                                    title: t("home.products.cta")
                                }}
                            >
                                {t("home.products.cta")}
                            </Button>
                        </div>
                    </SDSStack>
                </SDSContainer>
            </SDSSection>

            <SDSSection>
                <SDSContainer>
                    <SDSStack gap={6}>
                        <SDSStack gap={2}>
                            <p className="fr-text--sm fr-text--bold fr-mb-0">
                                {t("home.editorial.kicker")}
                            </p>
                            <SDSHeading level={2}>{t("home.editorial.title")}</SDSHeading>
                            <SDSLead>{t("home.editorial.subtitle")}</SDSLead>
                        </SDSStack>
                        <SDSGrid columns={{ mobile: 1, tablet: 2, desktop: 3 }} gap={5}>
                            <SDSCard
                                tag={t("home.editorial.items.platform.tag")}
                                title={t("home.editorial.items.platform.title")}
                                description={t("home.editorial.items.platform.description")}
                                footer={
                                    <Button
                                        priority="tertiary"
                                        linkProps={{
                                            href: localizeHref(
                                                locale,
                                                homeEditorial.feature.href
                                            ),
                                            title: t("home.editorial.items.platform.link")
                                        }}
                                    >
                                        {t("home.editorial.items.platform.link")}
                                    </Button>
                                }
                            />
                            {homeEditorial.secondary.map(item => (
                                <SDSCard
                                    key={item.id}
                                    tag={t(`home.editorial.items.${item.id}.tag`)}
                                    title={t(`home.editorial.items.${item.id}.title`)}
                                    description={t(
                                        `home.editorial.items.${item.id}.description`
                                    )}
                                    footer={
                                        <Button
                                            priority="tertiary"
                                            linkProps={{
                                                href: localizeHref(locale, item.href),
                                                title: t(`home.editorial.items.${item.id}.link`)
                                            }}
                                        >
                                            {t(`home.editorial.items.${item.id}.link`)}
                                        </Button>
                                    }
                                />
                            ))}
                        </SDSGrid>
                    </SDSStack>
                </SDSContainer>
            </SDSSection>

            <SDSSection tone="subtle">
                <SDSContainer>
                    <SDSStack gap={6}>
                        <SDSStack gap={2}>
                            <p className="fr-text--sm fr-text--bold fr-mb-0">
                                {t("home.news.kicker")}
                            </p>
                            <SDSHeading level={2}>{t("home.news.title")}</SDSHeading>
                            <SDSLead>{t("home.news.subtitle")}</SDSLead>
                        </SDSStack>
                        <SDSNewsList horizontal items={newsItems} />
                        <div>
                            <Button
                                priority="secondary"
                                linkProps={{
                                    href: localizeHref(locale, "/news"),
                                    title: t("home.news.cta")
                                }}
                            >
                                {t("home.news.cta")}
                            </Button>
                        </div>
                    </SDSStack>
                </SDSContainer>
            </SDSSection>

            <SDSSection>
                <SDSContainer size="narrow">
                    <SDSStack gap={4} align="start">
                        <p className="fr-text--sm fr-text--bold fr-mb-0">
                            {t("home.cta.kicker")}
                        </p>
                        <SDSHeading level={2}>{t("home.cta.title")}</SDSHeading>
                        <SDSLead>{t("home.cta.subtitle")}</SDSLead>
                        <ButtonsGroup
                            inlineLayoutWhen="md and up"
                            buttons={[
                                {
                                    linkProps: {
                                        href: localizeHref(locale, "/contact"),
                                        title: t("home.cta.primary")
                                    },
                                    children: t("home.cta.primary")
                                },
                                {
                                    priority: "secondary",
                                    linkProps: {
                                        href: localizeHref(locale, "/developers"),
                                        title: t("home.cta.secondary")
                                    },
                                    children: t("home.cta.secondary")
                                }
                            ]}
                        />
                    </SDSStack>
                </SDSContainer>
            </SDSSection>
        </>
    );
}
