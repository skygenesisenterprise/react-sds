import React, { memo, forwardRef, type ReactNode, type CSSProperties } from "react";
import { symToStr } from "tsafe/symToStr";
import { createComponentI18nApi } from "../i18n";
import { fr } from "../fr";
import { cx } from "../tools/cx";
import { assert } from "tsafe/assert";
import type { Equals } from "tsafe";
import { getLink } from "../link";
import type { RegisteredLinkProps } from "../link";
import { generateValidHtmlId } from "../tools/generateValidHtmlId";

export type MegaMenuProps = {
    classes?: Partial<
        Record<"root" | "leader" | "category" | "list" | "footer", string>
    >;
    style?: CSSProperties;
    leader?: MegaMenuProps.Leader;
    categories: MegaMenuProps.Category[];
    /** Secondary links displayed on the right side of the footer. */
    footerLinks?: MegaMenuProps.FooterLink[];
};

export namespace MegaMenuProps {
    export type Link = {
        text: ReactNode;
        /** Optional muted description shown under the link title. */
        description?: ReactNode;
        linkProps: RegisteredLinkProps;
        isActive?: boolean;
    };

    export type FooterLink = {
        text: ReactNode;
        linkProps: RegisteredLinkProps;
    };

    export type Leader = {
        title: ReactNode;
        paragraph: ReactNode;
        link?: {
            linkProps: RegisteredLinkProps;
            text: ReactNode;
        };
    };

    export type Category = {
        links: Link[];
    } & (
        | {
              categoryMainLink: {
                  text: ReactNode;
                  linkProps: RegisteredLinkProps;
              };
              categoryMainText?: never;
          }
        | {
              categoryMainText: ReactNode;
              categoryMainLink?: never;
          }
    );
}

export const MegaMenu = memo(
    forwardRef<HTMLDivElement, MegaMenuProps & { id: string }>((props, ref) => {
        const {
            id,
            classes = {},
            style,
            leader,
            categories,
            footerLinks,
            ...rest
        } = props;

        assert<Equals<keyof typeof rest, never>>();

        const { t } = useTranslation();

        const { Link } = getLink();

        return (
            <div
                className={cx(fr.cx("fr-mega-menu"), "sds-mega-menu", classes.root)}
                style={style}
                tabIndex={-1}
                id={id}
                data-columns={Math.min(Math.max(categories.length, 1), 8)}
                ref={ref}
                {...rest}
            >
                <div className={fr.cx("fr-container", "fr-container--fluid", "fr-container-lg")}>
                    <button className={fr.cx("fr-link--close", "fr-link")} aria-controls={id}>
                        {t("close")}
                    </button>

                    {leader !== undefined && (
                        <div
                            className={cx(
                                fr.cx("fr-mega-menu__leader"),
                                "sds-mega-menu__leader",
                                classes.leader
                            )}
                        >
                            <h4 className="sds-mega-menu__leader-title">{leader.title}</h4>
                            <p className="sds-mega-menu__leader-text">{leader.paragraph}</p>
                        </div>
                    )}

                    <div className="sds-mega-menu__columns">
                        {categories.map(({ categoryMainLink, categoryMainText, links }, i) => (
                            <div className="sds-mega-menu__column" key={i}>
                                {categoryMainLink !== undefined && (
                                    <h5
                                        className={cx(
                                            fr.cx("fr-mega-menu__category"),
                                            "sds-mega-menu__category",
                                            classes.category
                                        )}
                                    >
                                        <Link
                                            {...categoryMainLink.linkProps}
                                            id={
                                                categoryMainLink.linkProps.id ??
                                                `${id}-category-link${generateValidHtmlId({
                                                    "text": categoryMainLink.text
                                                })}-${i}`
                                            }
                                            className={cx(
                                                fr.cx("fr-nav__link"),
                                                "sds-mega-menu__category-link",
                                                categoryMainLink.linkProps.className
                                            )}
                                        >
                                            {categoryMainLink.text}
                                        </Link>
                                    </h5>
                                )}
                                {categoryMainText !== undefined && (
                                    <h5
                                        className={cx(
                                            fr.cx("fr-mega-menu__category"),
                                            "sds-mega-menu__category",
                                            classes.category
                                        )}
                                    >
                                        {categoryMainText}
                                    </h5>
                                )}
                                <ul
                                    className={cx(
                                        fr.cx("fr-mega-menu__list"),
                                        "sds-mega-menu__list",
                                        classes.list
                                    )}
                                >
                                    {links.map(({ linkProps, text, description, isActive }, j) => (
                                        <li key={j}>
                                            <Link
                                                {...linkProps}
                                                id={
                                                    linkProps.id ??
                                                    `${id}-link${generateValidHtmlId({
                                                        "text": text
                                                    })}-${i}-${j}`
                                                }
                                                className={cx(
                                                    fr.cx("fr-nav__link"),
                                                    "sds-mega-menu__link",
                                                    linkProps.className
                                                )}
                                                {...(!isActive ? {} : { "aria-current": "page" })}
                                            >
                                                <span className="sds-mega-menu__link-title">
                                                    {text}
                                                </span>
                                                {description !== undefined && (
                                                    <span className="sds-mega-menu__link-desc">
                                                        {description}
                                                    </span>
                                                )}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {(leader?.link !== undefined ||
                        (footerLinks !== undefined && footerLinks.length > 0)) && (
                        <div className={cx("sds-mega-menu__footer", classes.footer)}>
                            {leader?.link !== undefined && (
                                <Link
                                    {...leader.link.linkProps}
                                    id={
                                        leader.link.linkProps.id ??
                                        `${id}-leader-link${generateValidHtmlId({
                                            "text": leader.link.text
                                        })}`
                                    }
                                    className={cx(
                                        "sds-mega-menu__footer-primary",
                                        leader.link.linkProps.className
                                    )}
                                >
                                    {leader.link.text}
                                    <span className="sds-mega-menu__footer-arrow" aria-hidden="true">
                                        →
                                    </span>
                                </Link>
                            )}
                            {footerLinks !== undefined && footerLinks.length > 0 && (
                                <div className="sds-mega-menu__footer-links">
                                    {footerLinks.map(({ text, linkProps }, i) => (
                                        <Link
                                            key={i}
                                            {...linkProps}
                                            id={
                                                linkProps.id ??
                                                `${id}-footer-link${generateValidHtmlId({
                                                    "text": text
                                                })}-${i}`
                                            }
                                            className={cx(
                                                "sds-mega-menu__footer-link",
                                                linkProps.className
                                            )}
                                        >
                                            {text}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        );
    })
);

MegaMenu.displayName = symToStr({ MegaMenu });

const { useTranslation, addMegaMenuTranslations } = createComponentI18nApi({
    "componentName": symToStr({ MegaMenu }),
    "frMessages": {
        /* spell-checker: disable */
        "close": "Fermer"
        /* spell-checker: enable */
    }
});

addMegaMenuTranslations({
    "lang": "en",
    "messages": {
        "close": "Close"
    }
});

export { addMegaMenuTranslations };

export default MegaMenu;
