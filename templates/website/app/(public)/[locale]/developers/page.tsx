import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SectionPage } from "@/components/public/content/section-page";
import type { Locale } from "@/i18n/routing";

export const metadata: Metadata = { title: "Développeurs" };

export default async function DevelopersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "common" });
  void t;
  return <SectionPage locale={locale as Locale} kind="liensUtiles" />;
}
