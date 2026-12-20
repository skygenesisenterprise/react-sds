import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SDSContainer } from "@skygenesisenterprise/react-sds/sds/layout/SDSContainer";
import { SDSSection } from "@skygenesisenterprise/react-sds/sds/layout/SDSSection";
import { SDSStack } from "@skygenesisenterprise/react-sds/sds/layout/SDSStack";
import { SDSCard } from "@skygenesisenterprise/react-sds/sds/content/SDSCard";
import { SDSLinkList } from "@skygenesisenterprise/react-sds/sds/content/SDSLinkList";
import { SDSHeading } from "@skygenesisenterprise/react-sds/sds/typography/SDSHeading";
import { SDSLead } from "@skygenesisenterprise/react-sds/sds/typography/SDSLead";
import { PageIntro } from "@/components/public/content/PageIntro";
import { ButtonsGroup, CallOut } from "@/components/common/SdsClient";
import { solutionSections } from "@/lib/home-content";
import { isSiteLocale } from "@/lib/site-config";
import { localizeHref } from "@/lib/site-structure";
import { getPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    return getPageMetadata(locale, "solutions", "/solutions");
}

export default async function SolutionsPage({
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

    return (
        <>
            <PageIntro
                kicker={t("solutions.hero.kicker")}
                title={t("solutions.hero.title")}
                subtitle={t("solutions.hero.subtitle")}
                breadcrumb={[
                    { label: t("common.home"), href: localizeHref(locale, "/") },
                    { label: t("header.nav.solutions.label") }
                ]}
            />

            <SDSSection>
                <SDSContainer>
                    <div className="fr-grid-row fr-grid-row--gutters">
                        <aside className="fr-col-12 fr-col-lg-3">
                            <SDSLinkList
                                title={t("solutions.tocTitle")}
                                items={solutionSections.map(section => ({
                                    label: t(`solutions.sections.${section.id}.title`),
                                    href: `#${section.id}`
                                }))}
                            />
                        </aside>
                        <div className="fr-col-12 fr-col-lg-9">
                            {solutionSections.map(section => (
                                <section
                                    key={section.id}
                                    id={section.id}
                                    className="fr-mb-8w"
                                >
                                    <SDSStack gap={4} align="start">
                                        <p className="fr-text--sm fr-text--bold fr-mb-0">
                                            <i
                                                className={section.iconId}
                                                aria-hidden="true"
                                            />{" "}
                                            {t(`solutions.sections.${section.id}.kicker`)}
                                        </p>
                                        <SDSHeading level={2}>
                                            {t(`solutions.sections.${section.id}.title`)}
                                        </SDSHeading>
                                        <SDSLead>
                                            {t(`solutions.sections.${section.id}.lead`)}
                                        </SDSLead>
                                        <p>{t(`solutions.sections.${section.id}.body`)}</p>
                                        <ul>
                                            {(
                                                t.raw(
                                                    `solutions.sections.${section.id}.points`
                                                ) as string[]
                                            ).map(point => (
                                                <li key={point}>{point}</li>
                                            ))}
                                        </ul>
                                        <SDSCard
                                            tone="subtle"
                                            variant="flat"
                                            title={t(
                                                `solutions.sections.${section.id}.statValue`
                                            )}
                                            description={t(
                                                `solutions.sections.${section.id}.statLabel`
                                            )}
                                        />
                                        <ButtonsGroup
                                            inlineLayoutWhen="md and up"
                                            buttons={[
                                                {
                                                    priority: "secondary",
                                                    linkProps: {
                                                        href: localizeHref(locale, "/contact"),
                                                        title: t(
                                                            `solutions.sections.${section.id}.cta`
                                                        )
                                                    },
                                                    children: t(
                                                        `solutions.sections.${section.id}.cta`
                                                    )
                                                }
                                            ]}
                                        />
                                    </SDSStack>
                                </section>
                            ))}
                        </div>
                    </div>
                </SDSContainer>
            </SDSSection>

            <SDSSection tone="subtle">
                <SDSContainer size="narrow">
                    <CallOut
                        title={t("solutions.cta.title")}
                        buttonProps={{
                            linkProps: {
                                href: localizeHref(locale, "/contact"),
                                title: t("solutions.cta.button")
                            },
                            children: t("solutions.cta.button")
                        }}
                    >
                        {t("solutions.cta.text")}
                    </CallOut>
                </SDSContainer>
            </SDSSection>
        </>
    );
}
