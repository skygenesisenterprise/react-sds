"use client";

import { usePathname, useRouter } from "next/navigation";
import { LanguageSelect } from "@skygenesisenterprise/react-sds/LanguageSelect";

export function LocaleSwitcher({ id }: { id?: string }) {
    const pathname = usePathname() ?? "/";
    const router = useRouter();
    const currentLocale = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";

    function setLang(nextLocale: string) {
        const rest = pathname.replace(/^\/(fr|en)(?=\/|$)/, "");
        const search = typeof window === "undefined" ? "" : window.location.search;
        router.push(`/${nextLocale}${rest}${search}`);
    }

    return (
        <LanguageSelect
            id={id}
            supportedLangs={["fr", "en"] as const}
            fullNameByLang={{ fr: "Français", en: "English" }}
            lang={currentLocale}
            setLang={setLocaleOrNavigate}
        />
    );

    function setLocaleOrNavigate(locale: "fr" | "en") {
        setLang(locale);
    }
}
