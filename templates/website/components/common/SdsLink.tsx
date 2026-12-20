"use client";

import NextLink from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type SdsLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href?: string;
    to?: string;
    children?: ReactNode;
};

/**
 * Adapter passed to the SDS link provider. SDS keeps ownership of external,
 * anchor and URI-scheme links; internal paths are rendered by next/link.
 */
export function SdsLink({ href, to, children, ...rest }: SdsLinkProps) {
    const target = href ?? to ?? "#";

    if (
        target.startsWith("#") ||
        /^(?:https?:)?\/\//.test(target) ||
        target.startsWith("mailto:") ||
        target.startsWith("tel:")
    ) {
        return (
            <a href={target} {...rest}>
                {children}
            </a>
        );
    }

    return (
        <NextLink href={target} {...rest}>
            {children}
        </NextLink>
    );
}
