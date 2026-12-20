"use client";

import * as React from "react";
import type { ComponentType } from "react";
import { useTranslations } from "next-intl";
import { NewsletterForm } from "./newsletter-form";
import { FacebookIcon } from "@/components/icons/FacebookIcon";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";
import { ThreadsIcon } from "@/components/icons/ThreadsIcon";
import { TwitterIcon } from "@/components/icons/TwitterIcon";

/** Icon of each social account, keyed by the `follow` list below. */
const SOCIAL_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  x: TwitterIcon,
  facebook: FacebookIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
  threads: ThreadsIcon,
};

/**
 * Social accounts of Sky Genesis Enterprise. The hrefs are placeholders (Sky Genesis Enterprise's
 * real accounts do not exist yet); labels resolve under
 * `stayInTouch.follow.items.<key>`.
 */
const FOLLOW_LINKS = [
  { key: "x", href: "https://x.com" },
  { key: "facebook", href: "https://www.facebook.com" },
  { key: "linkedin", href: "https://www.linkedin.com" },
  { key: "instagram", href: "https://www.instagram.com" },
  { key: "threads", href: "https://www.threads.net" },
] as const;

/**
 * “Stay in touch” band of Sky Genesis Enterprise Footer: newsletter subscription and
 * Sky Genesis Enterprise's social accounts.
 *
 * Newsletter and social accounts are deliberately absent from the homepage —
 * they live in the footer, a secondary zone of the portal, so they never
 * compete with the public services of the page.
 *
 * The layout reuses the SDS primitives of `@skygenesisenterprise/react-sds/main.css`
 * (`.gov-container`, SDS grid) and the `--sds-*` tokens; no local stylesheet.
 */
export function StayInTouch() {
  const t = useTranslations("stayInTouch");

  return (
    <div
      style={{
        background: "var(--sds-color-surface-muted)",
        paddingBlock: "2rem",
      }}
    >
      <div className="gov-container">
        <div className="fr-grid-row fr-grid-row--gutters" style={{ alignItems: "start" }}>
          <div className="fr-col-12 fr-col-lg-8">
            <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.125rem", lineHeight: 1.4 }}>
              {t("newsletter.title")}
            </h2>
            <p
              style={{
                margin: "0 0 1rem",
                maxWidth: "36rem",
                fontSize: "0.875rem",
                lineHeight: 1.6,
                color: "var(--sds-color-text-muted)",
              }}
            >
              {t("newsletter.desc")}
            </p>
            <NewsletterForm />
          </div>
          <div
            className="fr-col-12 fr-col-lg-4"
            style={{ paddingLeft: 0 }}
          >
            <h2
              style={{
                margin: "0 0 1rem",
                fontSize: "0.9375rem",
                lineHeight: 1.4,
              }}
            >
              {t("follow.title")}
            </h2>
            <ul
              role="list"
              style={{
                listStyle: "none",
                margin: "0",
                padding: "0",
                display: "flex",
                flexWrap: "wrap",
                gap: "0.625rem",
              }}
            >
              {FOLLOW_LINKS.map((item) => {
                const Icon = SOCIAL_ICONS[item.key];
                return (
                  <li key={item.key}>
                    <a
                      href={item.href}
                      aria-label={t(`follow.items.${item.key}`)}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "2.25rem",
                        height: "2.25rem",
                        color: "var(--sds-color-text)",
                        background: "var(--sds-color-background)",
                        border: "1px solid var(--sds-color-border)",
                        borderRadius: "50%",
                        textDecoration: "none",
                      }}
                    >
                      <Icon />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
