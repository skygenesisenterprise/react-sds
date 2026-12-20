"use client";

import { Footer } from "@skygenesisenterprise/react-sds/Footer";
import type { FooterProps } from "@skygenesisenterprise/react-sds/Footer";
import { useTranslations } from "next-intl";
import { footerNavigation, legalPaths, pageAnchors } from "@/lib/site-structure";
import { StayInTouch } from "./stay-in-touch";

const HOME_PATH = "/";

/**
 * Sky Genesis Enterprise Footer of the public portal.
 *
 * Layout aligned on the public website footer:
 *  - left rail: the institutional wordmark;
 *  - right: the seven navigation groups in a four-column grid that wraps onto
 *    a second row;
 *  - bottom bar: copyright on the left, legal links on the right.
 *
 * SDS provides the markup, accessibility line and responsive behaviour. This
 * component only decides what is shown, from the centralized `site-structure`
 * configuration and the message catalogs.
 */
export function SiteFooter() {
  const t = useTranslations();
  const tNavPanel = useTranslations("nav.panel");
  const tBrand = useTranslations("brand");
  const year = new Date().getFullYear();

  const linkList = footerNavigation.map((column) => ({
    categoryName: t(`footer.columns.${column.columnKey}.title`),
    links: column.links.map(({ labelKey, href }) => ({
      text: tNavPanel(labelKey),
      linkProps: { href },
    })),
  })) as FooterProps.LinkList.List;

  return (
    <>
      {/* Newsletter and social accounts: a secondary “stay in touch” zone,
          kept out of the homepage so they never compete with the public
          services presented there. */}
      <StayInTouch />
      <Footer
        id={pageAnchors.footer}
        className="gov-footer"
        accessibility="partially compliant"
        identity={{
          imgUrl: "/brand/sky-genesis-enterprise.svg",
          alt: tBrand("companyName"),
          // The lockup artwork already carries the full wordmark, so no
          // institution line is displayed under the image. SDS requires the
          // field, hence the empty string.
          institution: "",
        }}
        homeLinkProps={{
          href: HOME_PATH,
          title: t("header.homeTitle"),
        }}
        contentDescription={t.rich("footer.license", {
          link: (chunks) => (
            <a href="https://github.com/skygenesisenterprise/" target="_blank" rel="noopener noreferrer">
              {chunks}
            </a>
          ),
        })}
        accessibilityLinkProps={{ href: legalPaths.accessibility }}
        termsLinkProps={{ href: legalPaths.terms }}
        bottomItems={[
          {
            text: t("footer.bottom.contact"),
            linkProps: { href: "/contact" },
          },
          {
            text: t("footer.bottom.planDuPortail"),
            linkProps: { href: legalPaths.sitemap },
          },
          {
            text: t("footer.bottom.documentsOpposables"),
            linkProps: { href: "/documents-opposables" },
          },
          {
            text: t("footer.bottom.privacy"),
            linkProps: { href: legalPaths.privacy },
          },
          {
            text: t("footer.bottom.cookies"),
            linkProps: { href: legalPaths.cookies },
          },
          {
            text: t("footer.bottom.publications"),
            linkProps: { href: "/publications-officielles" },
          },
        ]}
        license={t("footer.copyright", { year })}
        linkList={linkList}
      />
    </>
  );
}
