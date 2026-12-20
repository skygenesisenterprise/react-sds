import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join as pathJoin } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Header } from "../../src/Header";
import { Footer } from "../../src/Footer";
import { setIdentityAndHomeLinkProps } from "../../src/zz_internal/identityAndHomeLinkProps";
import { setLink } from "../../src/link";

const identity = {
    "imgUrl": "/sds-brand-placeholder.svg",
    "alt": "Sky Genesis Enterprise",
    "institution": "Sky Design System"
};

const homeLinkProps = {
    "href": "/",
    "title": "Home - Sky Design System"
};

const navigation = [
    {
        "text": "Components",
        "linkProps": { "href": "/components" },
        "isActive": true
    },
    {
        "text": "Guidelines",
        "menuLinks": [
            { "text": "Foundations", "linkProps": { "href": "/foundations" } },
            { "text": "Layout", "linkProps": { "href": "/layout" } }
        ]
    },
    {
        "text": "Resources",
        "megaMenu": {
            "categories": [
                {
                    "categoryMainText": "Documentation",
                    "links": [{ "text": "Tokens", "linkProps": { "href": "/tokens" } }]
                }
            ]
        }
    }
];

describe("website Header presentation", () => {
    it("keeps the DSFR navigation contract while adding the website skin", () => {
        setIdentityAndHomeLinkProps({ identity, homeLinkProps });

        const html = renderToStaticMarkup(
            createElement(Header, {
                identity,
                homeLinkProps,
                navigation,
                "quickAccessItems": [
                    {
                        "iconId": "fr-icon-question-line",
                        "text": "Documentation",
                        "linkProps": { "href": "/docs" }
                    }
                ],
                "onSearchButtonClick": () => {}
            })
        );

        expect(html).toContain("fr-header sds-website-header");
        expect(html).toContain("fr-header__body-row sds-website-header__row");
        expect(html).toContain("fr-nav sds-website-nav");
        expect(html).toContain('aria-label="Main menu"');
        expect(html).toContain('aria-current="page"');
        expect(html).toContain('aria-expanded="false"');
        expect(html).toContain("fr-collapse sds-website-nav__dropdown");
        expect(html).toContain("fr-mega-menu sds-website-nav__mega-menu");
        expect(html).toContain("fr-btns-group sds-website-header__actions-list");
        expect(html).toContain("fr-header__search fr-modal sds-website-header__search");
        expect(html).toContain("href=\"/components\"");
        expect(html).toContain("Foundations");
        expect(html).toContain("Tokens");
    });

    it("uses the registered link provider for navigation and quick access items", () => {
        setLink({
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            "Link": (props: any) =>
                createElement(
                    "a",
                    { ...props, "data-custom-link": "true" },
                    props.children
                )
        });

        setIdentityAndHomeLinkProps({ identity, homeLinkProps });

        const html = renderToStaticMarkup(
            createElement(Header, {
                identity,
                homeLinkProps,
                "navigation": [
                    { "text": "Docs", "linkProps": { "href": "/docs" }, "isActive": true }
                ],
                "quickAccessItems": [
                    {
                        "iconId": "fr-icon-question-line",
                        "text": "Help",
                        "linkProps": { "href": "/help" }
                    }
                ]
            })
        );

        expect(html.match(/data-custom-link="true"/g)?.length).toBeGreaterThanOrEqual(3);
    });
});

describe("website Footer presentation", () => {
    it("keeps configurable links, identity and legal content", () => {
        setIdentityAndHomeLinkProps({ identity, homeLinkProps });

        const html = renderToStaticMarkup(
            createElement(Footer, {
                "accessibility": "fully compliant",
                identity,
                homeLinkProps,
                "contentDescription": "Documentation and components.",
                "linkListTitle": createElement("h2", null, "Explore"),
                "linkList": [
                    {
                        "categoryName": "Foundations",
                        "links": [{ "text": "Colors", "linkProps": { "href": "/colors" } }]
                    },
                    {
                        "categoryName": "Components",
                        "links": [{ "text": "Header", "linkProps": { "href": "/header" } }]
                    }
                ] as never,
                "websiteMapLinkProps": { "href": "/sitemap" },
                "bottomItems": [{ "text": "Privacy", "linkProps": { "href": "/privacy" } }],
                "license": "© 2026 Sky Genesis Enterprise"
            })
        );

        expect(html).toContain("fr-footer sds-website-footer");
        expect(html).toContain("sds-website-footer__top-grid");
        expect(html).toContain("fr-footer__top-cat sds-website-footer__top-title");
        expect(html).toContain("href=\"/colors\"");
        expect(html).toContain("href=\"/header\"");
        expect(html).toContain("fr-footer__bottom sds-website-footer__bottom");
        expect(html).toContain("sds-website-footer__bottom-link");
        expect(html).toContain("© 2026 Sky Genesis Enterprise");
    });
});

describe("website styling integration", () => {
    const readStyle = (relativePath: string) =>
        readFileSync(pathJoin(process.cwd(), relativePath), "utf8");

    it("ships scoped native CSS using SDS tokens", () => {
        const headerCss = readStyle("src/styles/components/website-header.css");
        const footerCss = readStyle("src/styles/components/website-footer.css");
        const mainCss = readStyle("scripts/build/main.css");
        const themesCss = readStyle("src/styles/themes.css");

        expect(headerCss).toContain(".fr-header.sds-website-header");
        expect(headerCss).toContain("var(--sds-color-background)");
        expect(headerCss).not.toMatch(/@tailwind|@apply|className/);

        expect(footerCss).toContain(".fr-footer.sds-website-footer");
        expect(footerCss).toContain("var(--sds-color-border)");
        expect(footerCss).not.toMatch(/@tailwind|@apply|className/);

        expect(mainCss).toContain("./styles/components/website-header.css");
        expect(mainCss).toContain("./styles/components/website-footer.css");
        expect(themesCss).toContain(".dark");
        expect(themesCss).toContain('[data-fr-theme="dark"]');
    });
});
