"use client";

import * as React from "react";
import { Header } from "@skygenesisenterprise/react-sds/Header";
import { SkipLinks } from "@skygenesisenterprise/react-sds/SkipLinks";
import { headerFooterDisplayItem } from "@skygenesisenterprise/react-sds/Display";
import type { HeaderProps } from "@skygenesisenterprise/react-sds/Header";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { getDomainUrl } from "@/lib/domains";
import { pageAnchors, searchPath } from "@/lib/site-structure";
import { useAuth } from "@/context/AuthContext";
import { UserAccountMenu } from "@/components/public/header/user-account-menu";
import { siteAccountConfig } from "@/lib/site-config";
import { SiteNavigation } from "./site-navigation";

/**
 * Display settings trigger — icon only, like the search trigger. The label
 * stays in the DOM for assistive technologies.
 */
const displaySettingsItem: HeaderProps.QuickAccessItem = {
  ...headerFooterDisplayItem,
  buttonProps: {
    ...headerFooterDisplayItem.buttonProps,
    className: "sds-header__display-trigger",
  },
  text: <span className="sds-sr-only">{headerFooterDisplayItem.text}</span>,
};

/**
 * Sky Genesis Enterprise Header of the public portal.
 *
 * The SDS `Header` provides the institutional shell: brand lockup, quick
 * access actions, search modal, mobile menu button and the mobile drawer.
 * The primary navigation is `SiteNavigation`, aligned on the public website:
 * centred tabs, shared hover mega-menu panels, click-through to section
 * landing pages, keyboard support and mobile accordions.
 *
 * When the user is authenticated the “Sky Genesis” link is hidden and a
 * custom account menu (`UserAccountMenu`) is rendered instead.
 */
export function SiteHeader() {
  const t = useTranslations();
  const tBrand = useTranslations("brand");
  const router = useRouter();

  const handleSearch = (text: string) => {
    const query = text.trim();
    router.push(query ? `${searchPath}?q=${encodeURIComponent(query)}` : searchPath);
  };

  // Auth state for conditional account UI
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();

  // Quick-access items — “My Space” is a transversal action: it points to the
  // SSO identity layer when the user is not authenticated, and is replaced by
  // the account menu once the user is authenticated.
  const quickAccessItems = React.useMemo(() => {
    const items: HeaderProps.QuickAccessItem[] = [];

    if (!isAuthenticated || isAuthLoading) {
      items.push({
        iconId: "fr-icon-account-circle-line",
        text: t("header.myAccount"),
        linkProps: { href: getDomainUrl("sso", "/login") },
      });
    }

    items.push(displaySettingsItem);
    return items;
  }, [isAuthenticated, isAuthLoading, t]);

  return (
    <>
      <SkipLinks
        links={[
          { label: t("common.skipToContent"), anchor: `#${pageAnchors.content}` },
          { label: t("common.skipToFooter"), anchor: `#${pageAnchors.footer}` },
        ]}
      />
      <Header
        className="gov-header sds-site-header"
        identity={{
          imgUrl: "/brand/sky-genesis-enterprise.svg",
          alt: tBrand("companyName"),
          // The lockup artwork already carries the full wordmark, so no
          // institution line is displayed under the image. SDS requires the
          // field, hence the empty string.
          institution: "",
        }}
        homeLinkProps={{
          href: "/",
          title: t("header.homeTitle"),
        }}
        navigation={<SiteNavigation />}
        quickAccessItems={quickAccessItems}
        renderSearchInput={(params) => (
          <input {...params} placeholder={t("meta.searchPlaceholder")} />
        )}
        onSearchButtonClick={handleSearch}
      />
      {/* Account menu — rendered outside the SDS Header so it can use
          its own dropdown positioning and auth state without conflicting
          with the SDS quick-access toolbar. */}
      {siteAccountConfig.enabled && <UserAccountMenu />}
    </>
  );
}
