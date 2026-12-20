import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SDSContainer } from "@skygenesisenterprise/react-sds/sds/layout/SDSContainer";
import { SDSSection } from "@skygenesisenterprise/react-sds/sds/layout/SDSSection";
import { SDSStack } from "@skygenesisenterprise/react-sds/sds/layout/SDSStack";
import { SDSCard } from "@skygenesisenterprise/react-sds/sds/content/SDSCard";
import { SDSLinkList } from "@skygenesisenterprise/react-sds/sds/content/SDSLinkList";
import { PageIntro } from "@/components/public/content/PageIntro";
import { ContactForm } from "@/components/public/content/ContactForm";
import { isSiteLocale, siteConfig } from "@/lib/site-config";
import { localizeHref } from "@/lib/site-structure";
import { getPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    return getPageMetadata(locale, "contact", "/contact");
}

export default async function ContactPage({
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
                kicker={t("contact.hero.kicker")}
                title={t("contact.hero.title")}
                subtitle={t("contact.hero.subtitle")}
                breadcrumb={[
                    { label: t("common.home"), href: localizeHref(locale, "/") },
                    { label: t("header.nav.contact.label") }
                ]}
            />

            <SDSSection>
                <SDSContainer>
                    <div className="fr-grid-row fr-grid-row--gutters">
                        <div className="fr-col-12 fr-col-lg-7">
                            <SDSStack gap={5}>
                                <h2 className="fr-mb-0">{t("contact.form.title")}</h2>
                                <ContactForm />
                            </SDSStack>
                        </div>
                        <aside className="fr-col-12 fr-col-lg-5">
                            <SDSStack gap={5}>
                                <SDSCard
                                    tone="subtle"
                                    tag={t("contact.aside.title")}
                                    title={t("contact.aside.githubTitle")}
                                    description={t("contact.aside.githubText")}
                                    footer={
                                        <SDSLinkList
                                            items={[
                                                {
                                                    label: t("contact.aside.githubCta"),
                                                    href: siteConfig.githubUrl
                                                }
                                            ]}
                                        />
                                    }
                                />
                                <SDSStack gap={5}>
                                    <SDSCard
                                        variant="flat"
                                        title={t("contact.aside.responseTitle")}
                                        description={t("contact.aside.responseText")}
                                    />
                                    <SDSCard
                                        variant="flat"
                                        title={t("contact.aside.officeTitle")}
                                        description={t("contact.aside.officeText")}
                                    />
                                </SDSStack>
                            </SDSStack>
                        </aside>
                    </div>
                </SDSContainer>
            </SDSSection>
        </>
    );
}
