"use client";

import { useTranslations } from "next-intl";
import { Footer, type FooterProps } from "@skygenesisenterprise/react-sds/Footer";
import { siteConfig } from "@/lib/site-config";
import {
    footerNavigation,
    legalLinks,
    localizeHref
} from "@/lib/site-structure";

export function SiteFooter({ locale }: { locale: string }) {
    const t = useTranslations();

    const linkList = footerNavigation.map(column => ({
        categoryName: t(`footer.columns.${column.key}`),
        links: column.links.map(link => {
            const text = t(`footer.links.${link.key}`);
            return {
                text,
                linkProps: {
                    href: link.external ? link.href : localizeHref(locale, link.href),
                    title: link.external ? `${text} - ${t("common.newWindow")}` : text
                }
            };
        })
    })) as FooterProps.LinkList.List;

    const bottomItems: FooterProps.BottomItem[] = [
        {
            text: t("sitemap.links.terms"),
            linkProps: {
                href: localizeHref(locale, legalLinks.terms),
                title: t("sitemap.links.terms")
            }
        },
        {
            text: t("footer.legal.privacy"),
            linkProps: {
                href: localizeHref(locale, legalLinks.privacy),
                title: t("footer.legal.privacy")
            }
        },
        {
            text: t("footer.legal.cookies"),
            linkProps: {
                href: localizeHref(locale, legalLinks.cookies),
                title: t("footer.legal.cookies")
            }
        }
    ];

    return (
        <Footer
            accessibility="fully compliant"
            identity={{
                imgUrl: siteConfig.logoUrl,
                alt: siteConfig.name,
                institution: t("footer.institution")
            }}
            homeLinkProps={{
                href: localizeHref(locale, "/"),
                title: t("footer.homeTitle")
            }}
            linkList={linkList}
            websiteMapLinkProps={{
                href: localizeHref(locale, legalLinks.sitemap),
                title: t("footer.legal.sitemap")
            }}
            accessibilityLinkProps={{
                href: localizeHref(locale, legalLinks.accessibility),
                title: t("footer.links.accessibility")
            }}
            bottomItems={bottomItems}
            license={t("footer.license")}
        />
    );
}
