import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SDSContainer } from "@skygenesisenterprise/react-sds/sds/layout/SDSContainer";
import { SDSSection } from "@skygenesisenterprise/react-sds/sds/layout/SDSSection";
import { SDSStack } from "@skygenesisenterprise/react-sds/sds/layout/SDSStack";
import { SDSArticleCard } from "@skygenesisenterprise/react-sds/sds/content/SDSArticleCard";
import { SDSNewsList } from "@skygenesisenterprise/react-sds/sds/content/SDSNewsList";
import { PageIntro } from "@/components/public/content/PageIntro";
import { newsArticles } from "@/lib/home-content";
import { isSiteLocale } from "@/lib/site-config";
import { localizeHref } from "@/lib/site-structure";
import { getPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    return getPageMetadata(locale, "news", "/news");
}

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    if (!isSiteLocale(locale)) {
        notFound();
    }
    setRequestLocale(locale);

    const t = await getTranslations({ locale });
    const [featured, ...secondary] = newsArticles;

    return (
        <>
            <PageIntro
                kicker={t("news.hero.kicker")}
                title={t("news.hero.title")}
                subtitle={t("news.hero.subtitle")}
                breadcrumb={[
                    { label: t("common.home"), href: localizeHref(locale, "/") },
                    { label: t("header.nav.news.label") }
                ]}
            />

            <SDSSection>
                <SDSContainer>
                    <SDSStack gap={5}>
                        <p className="fr-text--sm fr-text--bold fr-mb-0">
                            {t("news.featuredLabel")}
                        </p>
                        <SDSArticleCard
                            href={localizeHref(locale, `/news/${featured.slug}`)}
                            date={`${t(`news.articles.${featured.slug}.date`)} · ${t(
                                `news.articles.${featured.slug}.category`
                            )}`}
                            title={t(`news.articles.${featured.slug}.title`)}
                            description={t(`news.articles.${featured.slug}.excerpt`)}
                            image={<img src={featured.image} alt="" />}
                            linkLabel={t("common.readMore")}
                        />
                    </SDSStack>
                </SDSContainer>
            </SDSSection>

            <SDSSection tone="subtle">
                <SDSContainer>
                    <SDSStack gap={6}>
                        <p className="fr-text--sm fr-text--bold fr-mb-0">
                            {t("news.secondaryLabel")}
                        </p>
                        <SDSNewsList
                            horizontal
                            items={secondary.map(article => ({
                                href: localizeHref(locale, `/news/${article.slug}`),
                                date: `${t(`news.articles.${article.slug}.date`)} · ${t(
                                    `news.articles.${article.slug}.category`
                                )}`,
                                title: t(`news.articles.${article.slug}.title`),
                                description: t(`news.articles.${article.slug}.excerpt`),
                                image: <img src={article.image} alt="" />,
                                linkLabel: t("common.readMore")
                            }))}
                        />
                    </SDSStack>
                </SDSContainer>
            </SDSSection>
        </>
    );
}
