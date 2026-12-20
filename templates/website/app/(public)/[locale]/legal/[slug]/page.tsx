import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SDSContainer } from "@skygenesisenterprise/react-sds/sds/layout/SDSContainer";
import { SDSSection } from "@skygenesisenterprise/react-sds/sds/layout/SDSSection";
import { SDSStack } from "@skygenesisenterprise/react-sds/sds/layout/SDSStack";
import { PageIntro } from "@/components/public/content/PageIntro";
import { isSiteLocale } from "@/lib/site-config";
import { legalSlugs, localizeHref, type LegalSlug } from "@/lib/site-structure";

function isLegalSlug(value: string): value is LegalSlug {
    return (legalSlugs as readonly string[]).includes(value);
}

export function generateStaticParams() {
    return legalSlugs.map(slug => ({ slug }));
}

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
    const { locale, slug } = await params;
    if (!isLegalSlug(slug)) {
        return {};
    }
    const t = await getTranslations({ locale });
    return {
        title: t(`legal.pages.${slug}.title`),
        description: t(`legal.pages.${slug}.description`)
    };
}

export default async function LegalPage({
    params
}: {
    params: Promise<{ locale: string; slug: string }>;
}) {
    const { locale, slug } = await params;
    if (!isSiteLocale(locale) || !isLegalSlug(slug)) {
        notFound();
    }
    setRequestLocale(locale);

    const t = await getTranslations({ locale });
    const sections = t.raw(`legal.pages.${slug}.sections`) as {
        title: string;
        paragraphs: string[];
    }[];

    return (
        <>
            <PageIntro
                tone="subtle"
                kicker={t("sitemap.groups.legalTitle")}
                title={t(`legal.pages.${slug}.title`)}
                subtitle={t(`legal.pages.${slug}.description`)}
                breadcrumb={[
                    { label: t("common.home"), href: localizeHref(locale, "/") },
                    { label: t(`legal.pages.${slug}.title`) }
                ]}
            />

            <SDSSection>
                <SDSContainer size="narrow">
                    <SDSStack gap={5}>
                        <p className="fr-text--sm fr-mb-0">
                            {t(`legal.pages.${slug}.updated`)}
                        </p>
                        <div className="gov-prose">
                            {sections.map(section => (
                                <section key={section.title}>
                                    <h2>{section.title}</h2>
                                    {section.paragraphs.map(paragraph => (
                                        <p key={paragraph}>{paragraph}</p>
                                    ))}
                                </section>
                            ))}
                        </div>
                    </SDSStack>
                </SDSContainer>
            </SDSSection>
        </>
    );
}
