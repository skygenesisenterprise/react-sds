import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function getPageMetadata(
    locale: string,
    page: string,
    path = "/"
): Promise<Metadata> {
    const t = await getTranslations({ locale, namespace: "meta" });
    const suffix = path === "/" ? "" : path;

    return {
        title: t(`pages.${page}.title`),
        description: t(`pages.${page}.description`),
        alternates: {
            canonical: `/${locale}${suffix}`,
            languages: {
                fr: `/fr${suffix}`,
                en: `/en${suffix}`
            }
        }
    };
}
