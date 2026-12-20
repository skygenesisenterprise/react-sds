import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SDSContainer } from "@skygenesisenterprise/react-sds/sds/layout/SDSContainer";
import { SDSSection } from "@skygenesisenterprise/react-sds/sds/layout/SDSSection";
import { SDSLinkList } from "@skygenesisenterprise/react-sds/sds/content/SDSLinkList";
import { PageIntro } from "@/components/public/content/PageIntro";
import { Summary } from "@skygenesisenterprise/react-sds/Summary";
import { isSiteLocale, siteConfig } from "@/lib/site-config";
import { localizeHref } from "@/lib/site-structure";
import { getPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    return getPageMetadata(locale, "developers", "/developers");
}

export default async function DevelopersPage({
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
    const toc = [
        { id: "quickstart", key: "quickstart" },
        { id: "architecture", key: "architecture" },
        { id: "components", key: "components" },
        { id: "theming", key: "theming" },
        { id: "navigation", key: "navigation" },
        { id: "resources", key: "resources" }
    ] as const;
    const componentRows = t.raw("developers.components.rows") as {
        name: string;
        role: string;
    }[];

    return (
        <>
            <PageIntro
                kicker={t("developers.hero.kicker")}
                title={t("developers.hero.title")}
                subtitle={t("developers.hero.subtitle")}
                breadcrumb={[
                    { label: t("common.home"), href: localizeHref(locale, "/") },
                    { label: t("header.nav.developers.label") }
                ]}
            />

            <SDSSection>
                <SDSContainer size="wide">
                    <div className="fr-grid-row fr-grid-row--gutters">
                        <aside className="fr-col-12 fr-col-lg-3">
                            <Summary
                                title={t("developers.tocTitle")}
                                links={toc.map(item => ({
                                    text: t(`developers.${item.key}.title`),
                                    linkProps: { href: `#${item.id}` }
                                }))}
                            />
                        </aside>
                        <div className="fr-col-12 fr-col-lg-9">
                            <div className="gov-prose">
                                <h2 id="quickstart">{t("developers.quickstart.title")}</h2>
                                <p>{t("developers.quickstart.lead")}</p>

                                <h3>{t("developers.quickstart.step1Title")}</h3>
                                <p>{t("developers.quickstart.step1Text")}</p>
                                <pre>
                                    <code>{t("developers.quickstart.codeInstall")}</code>
                                </pre>

                                <h3>{t("developers.quickstart.step2Title")}</h3>
                                <p>{t("developers.quickstart.step2Text")}</p>
                                <pre>
                                    <code>{t("developers.quickstart.codeCss")}</code>
                                </pre>

                                <h3>{t("developers.quickstart.step3Title")}</h3>
                                <p>{t("developers.quickstart.step3Text")}</p>
                                <pre>
                                    <code>{t("developers.quickstart.codeProvider")}</code>
                                </pre>

                                <h2 id="architecture">
                                    {t("developers.architecture.title")}
                                </h2>
                                {(
                                    t.raw("developers.architecture.paragraphs") as string[]
                                ).map(paragraph => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                                <h3>{t("developers.architecture.listTitle")}</h3>
                                <ul>
                                    {(
                                        t.raw("developers.architecture.listItems") as string[]
                                    ).map(item => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>

                                <h2 id="components">{t("developers.components.title")}</h2>
                                <p>{t("developers.components.lead")}</p>
                                <table>
                                    <thead>
                                        <tr>
                                            <th>{t("developers.components.colComponent")}</th>
                                            <th>{t("developers.components.colRole")}</th>
                                            <th>{t("developers.components.colImport")}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {componentRows.map(row => (
                                            <tr key={row.name}>
                                                <td>
                                                    <strong>{row.name}</strong>
                                                </td>
                                                <td>{row.role}</td>
                                                <td>
                                                    <code>
                                                        @skygenesisenterprise/react-sds/
                                                        {row.name}
                                                    </code>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                <h2 id="theming">{t("developers.theming.title")}</h2>
                                <p>
                                    <strong>{t("developers.theming.lead")}</strong>
                                </p>
                                <p>{t("developers.theming.body")}</p>
                                <pre>
                                    <code>{t("developers.theming.code")}</code>
                                </pre>

                                <h2 id="navigation">{t("developers.navigation.title")}</h2>
                                <p>
                                    <strong>{t("developers.navigation.lead")}</strong>
                                </p>
                                <p>{t("developers.navigation.body")}</p>
                                <ul>
                                    {(t.raw("developers.navigation.list") as string[]).map(
                                        item => (
                                            <li key={item}>{item}</li>
                                        )
                                    )}
                                </ul>

                                <h2 id="resources">{t("developers.resources.title")}</h2>
                                <SDSLinkList
                                    items={[
                                        {
                                            label: t("developers.resources.github"),
                                            href: siteConfig.githubUrl,
                                            description: t(
                                                "developers.resources.githubDescription"
                                            )
                                        },
                                        {
                                            label: t("developers.resources.news"),
                                            href: localizeHref(locale, "/news"),
                                            description: t(
                                                "developers.resources.newsDescription"
                                            )
                                        },
                                        {
                                            label: t("developers.resources.contact"),
                                            href: localizeHref(locale, "/contact"),
                                            description: t(
                                                "developers.resources.contactDescription"
                                            )
                                        }
                                    ]}
                                />
                            </div>
                        </div>
                    </div>
                </SDSContainer>
            </SDSSection>
        </>
    );
}
