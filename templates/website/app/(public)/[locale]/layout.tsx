import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { pageAnchors } from "@/lib/site-structure";
import { SdsProvider } from "@/components/public/sds/sds-provider";
import { SiteHeader } from "@/components/public/header/site-header";
import { SiteFooter } from "@/components/public/footer/site-footer";
import { BackToTopButton } from "@/components/common/back-to-top-button";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://skygenesisenterprise.com";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = routing.locales.includes(localeParam as Locale) ? (localeParam as Locale) : routing.defaultLocale;
  const tMeta = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: tMeta("defaultTitle"), template: `%s | ${tMeta("suffix")}` },
    description: tMeta("description"),
    icons: {
      icon: [{ url: "/brand/sky-genesis-enterprise.svg", type: "image/svg+xml" }, { url: "/icon-light-32x32.png" }],
      apple: "/apple-icon.png",
    },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  if (!routing.locales.includes(localeParam as Locale)) return null;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <SdsProvider lang={locale}>
        <div className="gov-page">
          <SiteHeader />
          <main id={pageAnchors.content} className="gov-main">{children}</main>
          <SiteFooter />
          <BackToTopButton />
        </div>
      </SdsProvider>
    </NextIntlClientProvider>
  );
}
