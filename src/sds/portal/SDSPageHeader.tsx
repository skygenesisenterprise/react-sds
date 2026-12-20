"use client";

import * as React from "react";
import { cx } from "../../tools/cx";
import { symToStr } from "tsafe/symToStr";
import { SDSBreadcrumb, type SDSBreadcrumbItem } from "./SDSBreadcrumb";
import "../../styles/components/sds-portal.css";

export type SDSPageHeaderProps = {
    className?: string;
    style?: React.CSSProperties;
    /** Small uppercase label above the title. */
    eyebrow?: React.ReactNode;
    title: React.ReactNode;
    description?: React.ReactNode;
    breadcrumbs?: SDSBreadcrumbItem[];
    actions?: React.ReactNode;
    aside?: React.ReactNode;
};

/**
 * Editorial page header: breadcrumb, heading column with eyebrow, title,
 * description and actions, plus an optional summary column on the right.
 * Used at the top of inner pages, below the site Header.
 */
export const SDSPageHeader = (props: SDSPageHeaderProps) => {
    const {
        className,
        style,
        eyebrow,
        title,
        description,
        breadcrumbs,
        actions,
        aside
    } = props;

    return (
        <section className={cx("sds-page-header", className)} style={style}>
            <div className="sds-page-header__container">
                {breadcrumbs !== undefined && breadcrumbs.length > 0 && (
                    <SDSBreadcrumb items={breadcrumbs} />
                )}
                <div className="sds-page-header__grid">
                    <div className="sds-page-header__main">
                        {eyebrow !== undefined && (
                            <p className="sds-page-header__eyebrow">{eyebrow}</p>
                        )}
                        <h1 className="sds-page-header__title">{title}</h1>
                        {description !== undefined && (
                            <p className="sds-page-header__description">{description}</p>
                        )}
                        {actions !== undefined && (
                            <div className="sds-page-header__actions">{actions}</div>
                        )}
                    </div>
                    {aside !== undefined && (
                        <div className="sds-page-header__aside">{aside}</div>
                    )}
                </div>
            </div>
        </section>
    );
};

SDSPageHeader.displayName = symToStr({ SDSPageHeader });

export default SDSPageHeader;
