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
import { Badge, Button, ButtonsGroup, CallOut } from "@/components/common/SdsClient";
import { productCatalog, productCategories } from "@/lib/home-content";
import { isSiteLocale } from "@/lib/site-config";
import { localizeHref } from "@/lib/site-structure";
import { getPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    return getPageMetadata(locale, "products", "/products");
}

export default async function ProductsPage({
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
                kicker={t("products.hero.kicker")}
                title={t("products.hero.title")}
                subtitle={t("products.hero.subtitle")}
                breadcrumb={[
                    { label: t("common.home"), href: localizeHref(locale, "/") },
                    { label: t("header.nav.products.label") }
                ]}
                actions={
                    <ButtonsGroup
                        inlineLayoutWhen="md and up"
                        buttons={[
                            {
                                linkProps: {
                                    href: localizeHref(locale, "/contact"),
                                    title: t("common.contactUs")
                                },
                                children: t("common.contactUs")
                            },
                            {
                                priority: "secondary",
                                linkProps: {
                                    href: localizeHref(locale, "/developers"),
                                    title: t("header.nav.developers.label")
                                },
                                children: t("header.nav.developers.label")
                            }
                        ]}
                    />
                }
            />

            {productCategories.map((category, index) => (
                <div id={category} key={category}>
                    <SDSSection tone={index % 2 === 1 ? "subtle" : "default"}>
                        <SDSContainer>
                            <SDSStack gap={6}>
                                <SDSStack gap={2}>
                                    <p className="fr-text--sm fr-text--bold fr-mb-0">
                                        {t(`products.categories.${category}.title`)}
                                    </p>
                                    <SDSHeading level={2}>
                                        {t(`products.categories.${category}.title`)}
                                    </SDSHeading>
                                    <SDSLead>
                                        {t(`products.categories.${category}.description`)}
                                    </SDSLead>
                                </SDSStack>
                                <SDSGrid
                                    columns={{ mobile: 1, tablet: 2, desktop: 3 }}
                                    gap={5}
                                >
                                    {productCatalog
                                        .filter(product => product.category === category)
                                        .map(product => (
                                            <div id={product.id} key={product.id}>
                                                <SDSCard
                                                    tag={
                                                        <>
                                                            <Badge
                                                                small
                                                                severity={
                                                                    product.badge === "new"
                                                                        ? "new"
                                                                        : product.badge === "beta"
                                                                          ? "warning"
                                                                          : "info"
                                                                }
                                                            >
                                                                {t(
                                                                    `products.items.${product.id}.badge`
                                                                )}
                                                            </Badge>{" "}
                                                            <i
                                                                className={product.iconId}
                                                                aria-hidden="true"
                                                            />{" "}
                                                            {t(
                                                                `products.items.${product.id}.tag`
                                                            )}
                                                        </>
                                                    }
                                                    title={t(`products.items.${product.id}.title`)}
                                                    description={t(
                                                        `products.items.${product.id}.description`
                                                    )}
                                                    footer={
                                                        <Button
                                                            priority="tertiary"
                                                            linkProps={{
                                                                href: localizeHref(
                                                                    locale,
                                                                    product.id === "sds"
                                                                        ? "/developers"
                                                                        : "/contact"
                                                                ),
                                                                title: t(
                                                                    `products.items.${product.id}.link`
                                                                )
                                                            }}
                                                        >
                                                            {t(
                                                                `products.items.${product.id}.link`
                                                            )}
                                                        </Button>
                                                    }
                                                />
                                            </div>
                                        ))}
                                </SDSGrid>
                            </SDSStack>
                        </SDSContainer>
                    </SDSSection>
                </div>
            ))}

            <SDSSection>
                <SDSContainer size="narrow">
                    <CallOut
                        title={t("products.cta.title")}
                        buttonProps={{
                            linkProps: {
                                href: localizeHref(locale, "/contact"),
                                title: t("products.cta.button")
                            },
                            children: t("products.cta.button"),
                            priority: "secondary"
                        }}
                    >
                        {t("products.cta.text")}
                    </CallOut>
                </SDSContainer>
            </SDSSection>
        </>
    );
}
