import { getTranslations } from "next-intl/server";
import { SDSContainer } from "@skygenesisenterprise/react-sds/sds/layout/SDSContainer";
import { SDSSection } from "@skygenesisenterprise/react-sds/sds/layout/SDSSection";
import { Button } from "@/components/common/SdsClient";
import { SDSStack } from "@skygenesisenterprise/react-sds/sds/layout/SDSStack";

export default async function LocaleNotFound() {
    const t = await getTranslations();

    return (
        <SDSSection tone="subtle">
            <SDSContainer size="narrow">
                <SDSStack gap={4} align="start">
                    <p className="fr-text--sm fr-text--bold fr-mb-0">404</p>
                    <h1 className="fr-mb-0">{t("notFound.title")}</h1>
                    <p>{t("notFound.text")}</p>
                    <Button linkProps={{ href: `/fr` }}>{t("notFound.home")}</Button>
                </SDSStack>
            </SDSContainer>
        </SDSSection>
    );
}
