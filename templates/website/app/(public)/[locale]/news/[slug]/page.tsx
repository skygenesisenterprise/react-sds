import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SDSContainer } from "@skygenesisenterprise/react-sds/sds/layout/SDSContainer";
import { SDSSection } from "@skygenesisenterprise/react-sds/sds/layout/SDSSection";
import { SDSLinkList } from "@skygenesisenterprise/react-sds/sds/content/SDSLinkList";
import { PageIntro } from "@/components/public/content/PageIntro";
import { Button } from "@/components/common/SdsClient";
import { newsArticles } from "@/lib/home-content";
import { isSiteLocale } from "@/lib/site-config";
import { localizeHref } from "@/lib/site-structure";

export function generateStaticParams() {
    return newsArticles.map(article => ({ slug: article.slug }));
}

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
    const { locale, slug } = await params;
    const article = newsArticles.find(item => item.slug === slug);

    if (article === undefined) {
        return {};
    }

    const t = await getTranslations({ locale });
    const basePath = `/news/${slug}`;

    return {
        title: t(`news.articles.${slug}.title`),
        description: t(`news.articles.${slug}.excerpt`),
        alternates: {
            canonical: `/${locale}${basePath}`,
            languages: {
                fr: `/fr${basePath}`,
                en: `/en${basePath}`
            }
        }
    };
}

export default async function NewsArticlePage({
    params
}: {
    params: Promise<{ locale: string; slug: string }>;
}) {
    const { locale, slug } = await params;
    if (!isSiteLocale(locale)) {
        notFound();
    }

    const article = newsArticles.find(item => item.slug === slug);
    if (article === undefined) {
        notFound();
    }

    setRequestLocale(locale);
    const t = await getTranslations({ locale });
    const body = t.raw(`news.articles.${slug}.body`) as string[];
    const related = newsArticles.filter(item => item.slug !== slug).slice(0, 3);

    return (
        <>
            <PageIntro
                tone="subtle"
                kicker={`${t(`news.articles.${slug}.category`)} · ${t(
                    `news.articles.${slug}.date`
                )}`}
                title={t(`news.articles.${slug}.title`)}
                subtitle={t(`news.articles.${slug}.excerpt`)}
                breadcrumb={[
                    { label: t("common.home"), href: localizeHref(locale, "/") },
                    { label: t("header.nav.news.label"), href: localizeHref(locale, "/news") },
                    { label: t(`news.articles.${slug}.title`) }
                ]}
            />

            <SDSSection>
                <SDSContainer>
                    <div className="fr-grid-row fr-grid-row--gutters">
                        <div className="fr-col-12 fr-col-lg-8">
                            <article className="gov-prose">
                                <p className="fr-text--sm fr-mb-4w">
                                    {t("news.detail.shareLabel")}
                                </p>
                                {body.map(paragraph => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                                <div className="fr-mt-6w">
                                    <Button
                                        priority="tertiary"
                                        linkProps={{
                                            href: localizeHref(locale, "/news"),
                                            title: t("news.detail.backToList")
                                        }}
                                    >
                                        {t("news.detail.backToList")}
                                    </Button>
                                </div>
                            </article>
                        </div>
                        <aside className="fr-col-12 fr-col-lg-4">
                            <SDSLinkList
                                title={t("news.detail.relatedTitle")}
                                items={related.map(item => ({
                                    label: t(`news.articles.${item.slug}.title`),
                                    href: localizeHref(locale, `/news/${item.slug}`),
                                    description: t(`news.articles.${item.slug}.date`)
                                }))}
                            />
                        </aside>
                    </div>
                </SDSContainer>
            </SDSSection>
        </>
    );
}
