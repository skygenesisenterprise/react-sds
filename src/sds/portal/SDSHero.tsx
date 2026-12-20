"use client";

import * as React from "react";
import { cx } from "../../tools/cx";
import { symToStr } from "tsafe/symToStr";
import "../../styles/components/sds-portal.css";

export type SDSHeroVariant = "banner" | "showcase" | "editorial";

export type SDSHeroImage = {
    src: string;
    alt?: string;
};

export type SDSHeroItem = {
    /** Small label shown above the title (category, theme…). */
    category?: React.ReactNode;
    title: React.ReactNode;
    href?: string;
    image?: SDSHeroImage;
};

export type SDSHeroProps = {
    className?: string;
    style?: React.CSSProperties;
    /**
     * Presentation of the hero:
     * - `banner`: legacy full-width institutional banner (default),
     * - `showcase`: centered promotional card on a blue gradient,
     * - `editorial`: lead story with media on the left and a news list on the right.
     */
    variant?: SDSHeroVariant;
    /** Optional kicker (small uppercase label above the title). */
    kicker?: React.ReactNode;
    title?: React.ReactNode;
    subtitle?: React.ReactNode;
    /** Actions slot (buttons / links) below the subtitle. */
    actions?: React.ReactNode;
    /** Main visual of the editorial variant (image element, video, illustration…). */
    media?: React.ReactNode;
    /** Convenience image for the editorial variant when `media` is not provided. */
    image?: SDSHeroImage;
    /** Side stories of the editorial variant. */
    items?: SDSHeroItem[];
    /** Call to action shown under the side stories (e.g. “Voir toute l'actualité”). */
    asideAction?: React.ReactNode;
    tone?: "primary" | "subtle";
};

/**
 * The hero banner of a page — choose between the legacy banner, a centered
 * showcase card (product / campaign) and an editorial lead-story layout
 * (main article + news list).
 */
export const SDSHero = (props: SDSHeroProps) => {
    const {
        className,
        style,
        variant = "banner",
        kicker,
        title,
        subtitle,
        actions,
        media,
        image,
        items,
        asideAction,
        tone
    } = props;

    const effectiveTone = tone ?? (variant === "editorial" ? "subtle" : "primary");

    if (variant === "editorial") {
        const editorialMedia =
            media !== undefined ? (
                media
            ) : image !== undefined ? (
                <img src={image.src} alt={image.alt ?? ""} />
            ) : undefined;

        return (
            <section
                className={cx(
                    "sds-hero",
                    "sds-hero--editorial",
                    effectiveTone === "subtle" && "sds-hero--subtle",
                    className
                )}
                data-variant="editorial"
                data-tone={effectiveTone}
                style={style}
            >
                <div className="sds-container sds-hero__editorial">
                    <div className="sds-hero__main">
                        {editorialMedia !== undefined && (
                            <div className="sds-hero__media">{editorialMedia}</div>
                        )}
                        {kicker !== undefined && <p className="sds-hero__kicker">{kicker}</p>}
                        {title !== undefined && <h1 className="sds-hero__title">{title}</h1>}
                        {subtitle !== undefined && (
                            <p className="sds-hero__subtitle">{subtitle}</p>
                        )}
                        {actions !== undefined && (
                            <div className="sds-hero__actions">{actions}</div>
                        )}
                    </div>
                    {(items !== undefined && items.length > 0) || asideAction !== undefined ? (
                        <aside className="sds-hero__aside">
                            {items !== undefined && items.length > 0 && (
                                <ul className="sds-hero__items">
                                    {items.map((item, i) => {
                                        const content = (
                                            <>
                                                {item.image !== undefined && (
                                                    <div className="sds-hero__item-media">
                                                        <img
                                                            src={item.image.src}
                                                            alt={item.image.alt ?? ""}
                                                        />
                                                    </div>
                                                )}
                                                <div className="sds-hero__item-body">
                                                    {item.category !== undefined && (
                                                        <p className="sds-hero__item-category">
                                                            {item.category}
                                                        </p>
                                                    )}
                                                    <p className="sds-hero__item-title">
                                                        {item.title}
                                                    </p>
                                                </div>
                                            </>
                                        );

                                        return (
                                            <li key={i}>
                                                {item.href !== undefined ? (
                                                    <a
                                                        className="sds-hero__item-link"
                                                        href={item.href}
                                                    >
                                                        {content}
                                                    </a>
                                                ) : (
                                                    <div className="sds-hero__item-link">
                                                        {content}
                                                    </div>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                            {asideAction !== undefined && (
                                <div className="sds-hero__aside-action">{asideAction}</div>
                            )}
                        </aside>
                    ) : null}
                </div>
            </section>
        );
    }

    return (
        <section
            className={cx(
                "sds-hero",
                variant === "showcase" && "sds-hero--showcase",
                effectiveTone === "subtle" && "sds-hero--subtle",
                className
            )}
            data-variant={variant}
            data-tone={effectiveTone}
            style={style}
        >
            <div className="sds-container">
                {kicker !== undefined && <p className="sds-hero__kicker">{kicker}</p>}
                {title !== undefined && <h1 className="sds-hero__title">{title}</h1>}
                {subtitle !== undefined && <p className="sds-hero__subtitle">{subtitle}</p>}
                {actions !== undefined && <div className="sds-hero__actions">{actions}</div>}
            </div>
        </section>
    );
};

SDSHero.displayName = symToStr({ SDSHero });

export default SDSHero;
