import { Button } from "@/components/common/SdsClient";
import { SDSContainer } from "@skygenesisenterprise/react-sds/sds/layout/SDSContainer";
import { SDSSection } from "@skygenesisenterprise/react-sds/sds/layout/SDSSection";
import { SDSStack } from "@skygenesisenterprise/react-sds/sds/layout/SDSStack";
import { SDSColumns } from "@skygenesisenterprise/react-sds/sds/layout/SDSColumns";

export default function GlobalNotFound() {
    return (
        <SDSSection tone="subtle">
            <SDSContainer size="narrow">
                <SDSStack gap={4}>
                    <p className="fr-text--sm fr-text--bold fr-mb-0">404</p>
                    <h1 className="fr-mb-0">Page introuvable / Page not found</h1>
                    <p>La page demandée n’existe pas. The requested page does not exist.</p>
                    <SDSColumns cols={2} gap={4}>
                        <Button linkProps={{ href: "/fr" }}>Accueil — Français</Button>
                        <Button priority="secondary" linkProps={{ href: "/en" }}>
                            Home — English
                        </Button>
                    </SDSColumns>
                </SDSStack>
            </SDSContainer>
        </SDSSection>
    );
}
