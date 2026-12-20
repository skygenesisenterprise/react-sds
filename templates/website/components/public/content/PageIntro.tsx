import type { ReactNode } from "react";
import { SDSPageHeader } from "@skygenesisenterprise/react-sds/sds/portal/SDSPageHeader";

export type BreadcrumbItem = {
    label: string;
    href?: string;
};

/**
 * Template adapter around the React SDS page header. All layout and styling
 * for inner page headers lives in <SDSPageHeader />; this wrapper only maps
 * the template's translation-friendly prop names.
 */
export function PageIntro({
    kicker,
    title,
    subtitle,
    breadcrumb,
    actions,
    aside
}: {
    kicker?: ReactNode;
    title: ReactNode;
    subtitle?: ReactNode;
    breadcrumb: BreadcrumbItem[];
    actions?: ReactNode;
    aside?: ReactNode;
    /** Kept for backwards compatibility with existing page calls. */
    tone?: "primary" | "subtle";
}) {
    return (
        <SDSPageHeader
            eyebrow={kicker}
            title={title}
            description={subtitle}
            breadcrumbs={breadcrumb}
            actions={actions}
            aside={aside}
        />
    );
}
