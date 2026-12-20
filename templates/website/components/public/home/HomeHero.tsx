import { SDSHero } from "@skygenesisenterprise/react-sds/sds/portal/SDSHero";
import { Button } from "@/components/common/SdsClient";

/**
 * Homepage hero wrapper. It only translates site content into SDSHero props;
 * layout and styling stay inside the React SDS component.
 */
export function HomeHero({
    title,
    subtitle,
    primaryLabel,
    primaryTitle,
    primaryHref
}: {
    title: string;
    subtitle: string;
    primaryLabel: string;
    primaryTitle: string;
    primaryHref: string;
}) {
    return (
        <SDSHero
            variant="showcase"
            title={title}
            subtitle={subtitle}
            actions={
                <Button
                    linkProps={{
                        href: primaryHref,
                        title: primaryTitle
                    }}
                >
                    {primaryLabel}
                </Button>
            }
        />
    );
}
