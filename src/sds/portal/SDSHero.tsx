"use client";

import * as React from "react";
import { cx } from "../../tools/cx";
import { symToStr } from "tsafe/symToStr";
import "../../styles/components/sds-portal.css";

export type SDSHeroProps = {
    className?: string;
    style?: React.CSSProperties;
    /** Visual layout. `showcase` renders the inset brand panel used on home pages. */
    variant?: "default" | "showcase";
    /** Optional kicker (small uppercase label above the title). */
    kicker?: React.ReactNode;
    title?: React.ReactNode;
    subtitle?: React.ReactNode;
    /** Actions slot (buttons / links) below the subtitle. */
    actions?: React.ReactNode;
    tone?: "primary" | "subtle";
};

/**
 * The hero banner of a page — an eye-catching headline block with a kicker, a title,
 * a subtitle and optional action buttons.
 */
export const SDSHero = (props: SDSHeroProps) => {
    const {
        className,
        style,
        variant = "default",
        kicker,
        title,
        subtitle,
        actions,
        tone = "primary"
    } = props;

    const content = (
        <>
            {kicker !== undefined && <p className="sds-hero__kicker">{kicker}</p>}
            {title !== undefined && <h1 className="sds-hero__title">{title}</h1>}
            {subtitle !== undefined && <p className="sds-hero__subtitle">{subtitle}</p>}
            {actions !== undefined && <div className="sds-hero__actions">{actions}</div>}
        </>
    );

    return (
        <section
            className={cx(
                "sds-hero",
                tone === "subtle" && "sds-hero--subtle",
                variant === "showcase" && "sds-hero--showcase",
                className
            )}
            data-tone={tone}
            data-variant={variant}
            style={style}
        >
            <div className="sds-container">
                {variant === "showcase" ? (
                    <div className="sds-hero__panel">{content}</div>
                ) : (
                    content
                )}
            </div>
        </section>
    );
};

SDSHero.displayName = symToStr({ SDSHero });

export default SDSHero;
