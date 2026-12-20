import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SDSContainer } from "@skygenesisenterprise/react-sds/sds/layout/SDSContainer";
import { SDSSection } from "@skygenesisenterprise/react-sds/sds/layout/SDSSection";
import { SDSStack } from "@skygenesisenterprise/react-sds/sds/layout/SDSStack";
import { SDSGrid } from "@skygenesisenterprise/react-sds/sds/layout/SDSGrid";
import { SDSCard } from "@skygenesisenterprise/react-sds/sds/content/SDSCard";
import { SDSHeading } from "@skygenesisenterprise/react-sds/sds/typography/SDSHeading";
import { SDSLead } from "@skygenesisenterprise/react-sds/sds/typography/SDSLead";
import { PageIntro } from "@/components/public/content/PageIntro";
import { CallOut } from "@/components/common/SdsClient";
import { isSiteLocale } from "@/lib/site-config";
import { localizeHref } from "@/lib/site-structure";
import { getPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    return getPageMetadata(locale, "about", "/about");
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    if (!isSiteLocale(locale)) {
        notFound();
    }
    setRequestLocale(locale);

    const t = await getTranslations({ locale });
    const missionParagraphs = t.raw("about.mission.paragraphs") as string[];
    const valueIds = ["sovereignty", "clarity", "craft", "responsibility"] as const;
    const governanceRows = t.raw("about.governance.rows") as {
        area: string;
        owner: string;
        cadence: string;
    }[];
    const commitments = t.raw("about.commitments.items") as {
        title: string;
        description: string;
    }[];

    return (
        <>
            <PageIntro
                kicker={t("about.hero.kicker")}
                title={t("about.hero.title")}
                subtitle={t("about.hero.subtitle")}
                breadcrumb={[
                    { label: t("common.home"), href: localizeHref(locale, "/") },
                    { label: t("header.nav.about.label") }
                ]}
            />

            <SDSSection>
                <SDSContainer>
                    <div className="fr-grid-row fr-grid-row--gutters">
                        <div className="fr-col-12 fr-col-lg-5">
                            <SDSStack gap={3}>
                                <p className="fr-text--sm fr-text--bold fr-mb-0">
                                    {t("about.mission.kicker")}
                                </p>
                                <SDSHeading level={2}>{t("about.mission.title")}</SDSHeading>
                            </SDSStack>
                        </div>
                        <div className="fr-col-12 fr-col-lg-7">
                            <div className="gov-prose">
                                {missionParagraphs.map(paragraph => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                                <blockquote>
                                    <p>{t("about.mission.quote")}</p>
                                </blockquote>
                            </div>
                        </div>
                    </div>
                </SDSContainer>
            </SDSSection>

            <SDSSection tone="subtle">
                <SDSContainer>
                    <SDSStack gap={6}>
                        <SDSStack gap={2}>
                            <p className="fr-text--sm fr-text--bold fr-mb-0">
                                {t("about.values.kicker")}
                            </p>
                            <SDSHeading level={2}>{t("about.values.title")}</SDSHeading>
                            <SDSLead>{t("about.values.subtitle")}</SDSLead>
                        </SDSStack>
                        <SDSGrid columns={{ mobile: 1, tablet: 2, desktop: 4 }} gap={5}>
                            {valueIds.map(id => (
                                <SDSCard
                                    key={id}
                                    tag={t(`about.values.items.${id}.tag`)}
                                    title={t(`about.values.items.${id}.title`)}
                                    description={t(`about.values.items.${id}.description`)}
                                />
                            ))}
                        </SDSGrid>
                    </SDSStack>
                </SDSContainer>
            </SDSSection>

            <SDSSection>
                <SDSContainer>
                    <SDSStack gap={6}>
                        <SDSStack gap={2}>
                            <p className="fr-text--sm fr-text--bold fr-mb-0">
                                {t("about.governance.kicker")}
                            </p>
                            <SDSHeading level={2}>{t("about.governance.title")}</SDSHeading>
                            <SDSLead>{t("about.governance.lead")}</SDSLead>
                        </SDSStack>
                        <div className="gov-prose">
                            <table>
                                <thead>
                                    <tr>
                                        <th>{t("about.governance.colArea")}</th>
                                        <th>{t("about.governance.colOwner")}</th>
                                        <th>{t("about.governance.colCadence")}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {governanceRows.map(row => (
                                        <tr key={row.area}>
                                            <td>
                                                <strong>{row.area}</strong>
                                            </td>
                                            <td>{row.owner}</td>
                                            <td>{row.cadence}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </SDSStack>
                </SDSContainer>
            </SDSSection>

            <SDSSection tone="subtle">
                <SDSContainer>
                    <SDSStack gap={6}>
                        <SDSStack gap={2}>
                            <p className="fr-text--sm fr-text--bold fr-mb-0">
                                {t("about.commitments.kicker")}
                            </p>
                            <SDSHeading level={2}>{t("about.commitments.title")}</SDSHeading>
                        </SDSStack>
                        <SDSGrid columns={{ mobile: 1, tablet: 2, desktop: 2 }} gap={5}>
                            {commitments.map(commitment => (
                                <SDSCard
                                    key={commitment.title}
                                    tag={t("about.commitments.kicker")}
                                    title={commitment.title}
                                    description={commitment.description}
                                />
                            ))}
                        </SDSGrid>
                    </SDSStack>
                </SDSContainer>
            </SDSSection>

            <SDSSection>
                <SDSContainer size="narrow">
                    <CallOut
                        title={t("about.cta.title")}
                        buttonProps={{
                            linkProps: {
                                href: localizeHref(locale, "/contact"),
                                title: t("about.cta.primary")
                            },
                            children: t("about.cta.primary")
                        }}
                    >
                        {t("about.cta.text")}
                    </CallOut>
                </SDSContainer>
            </SDSSection>
        </>
    );
}
