"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Header, type HeaderProps } from "@skygenesisenterprise/react-sds/Header";
import type { MainNavigationProps } from "@skygenesisenterprise/react-sds/MainNavigation";
import { siteConfig } from "@/lib/site-config";
import {
    isExternalHref,
    localizeHref,
    primaryNavigation,
    stripLocale
} from "@/lib/site-structure";
import { LocaleSwitcher } from "./LocaleSwitcher";

function hrefPath(href: string): string {
    return href.split("#")[0].split("?")[0] || "/";
}

export function SiteHeader({ locale }: { locale: string }) {
    const t = useTranslations();
    const router = useRouter();
    const pathname = usePathname() ?? `/${locale}`;
    const currentPath = stripLocale(pathname, locale);

    function pathIsActive(href: string): boolean {
        if (href.startsWith("#") || isExternalHref(href)) {
            return false;
        }
        const target = hrefPath(href);
        if (target === "/") {
            return currentPath === "/";
        }
        return currentPath === target || currentPath.startsWith(`${target}/`);
    }

    function linkText(key: string): string {
        return t(key);
    }

    const navigation: MainNavigationProps.Item[] = primaryNavigation.map(item => {
        const label = linkText(`header.nav.${item.key}.label`);

        if ("href" in item) {
            return {
                text: label,
                linkProps: {
                    href: localizeHref(locale, item.href),
                    title: label
                },
                isActive: pathIsActive(item.href)
            };
        }

        if ("menu" in item) {
            return {
                text: label,
                isActive: item.menu.some(link => pathIsActive(link.href)),
                menuLinks: item.menu.map(link => {
                    const text = linkText(`header.nav.${item.key}.links.${link.key}`);
                    return {
                        text,
                        linkProps: {
                            href: localizeHref(locale, link.href),
                            title: text
                        },
                        isActive: !link.href.includes("#") && pathIsActive(link.href)
                    };
                })
            };
        }

        const allMegaLinks = item.megaMenu.categories.flatMap(category => category.links);
        return {
            text: label,
            isActive:
                pathIsActive(item.megaMenu.leader.href) ||
                allMegaLinks.some(link => pathIsActive(link.href)),
            megaMenu: {
                leader: {
                    title: t(`header.nav.${item.key}.leader.title`),
                    paragraph: t(`header.nav.${item.key}.leader.paragraph`),
                    link: {
                        text: t(`header.nav.${item.key}.leader.cta`),
                        linkProps: {
                            href: localizeHref(locale, item.megaMenu.leader.href),
                            title: t(`header.nav.${item.key}.leader.cta`)
                        }
                    }
                },
                categories: item.megaMenu.categories.map(category => ({
                    categoryMainLink: {
                        text: t(`header.nav.${item.key}.categories.${category.key}`),
                        linkProps: {
                            href: localizeHref(locale, category.href),
                            title: t(`header.nav.${item.key}.categories.${category.key}`)
                        }
                    },
                    links: category.links.map(link => {
                        const text = linkText(`header.nav.${item.key}.links.${link.key}`);
                        return {
                            text,
                            linkProps: {
                                href: localizeHref(locale, link.href),
                                title: text
                            },
                            isActive: !link.href.includes("#") && pathIsActive(link.href)
                        };
                    })
                }))
            }
        };
    });

    const quickAccessItems: HeaderProps["quickAccessItems"] = [
        <span key="locale-switcher" className="sds-website-header__locale">
            <LocaleSwitcher />
        </span>,
        {
            iconId: "fr-icon-mail-line",
            text: t("header.quick.contact"),
            linkProps: {
                href: localizeHref(locale, "/contact"),
                title: t("header.quick.contact")
            }
        },
        {
            iconId: "ri-github-line",
            text: t("header.quick.github"),
            linkProps: {
                href: siteConfig.githubUrl,
                title: `${t("header.quick.github")} - ${t("common.newWindow")}`
            }
        }
    ];

    return (
        <Header
            identity={{
                imgUrl: siteConfig.logoUrl,
                alt: siteConfig.name,
                institution: t("header.institution")
            }}
            homeLinkProps={{
                href: localizeHref(locale, "/"),
                title: t("header.homeTitle")
            }}
            navigation={navigation}
            quickAccessItems={quickAccessItems}
            onSearchButtonClick={text => {
                const query = text.trim();
                const searchPath = localizeHref(locale, "/search");
                router.push(
                    query === "" ? searchPath : `${searchPath}?q=${encodeURIComponent(query)}`
                );
            }}
        />
    );
}
