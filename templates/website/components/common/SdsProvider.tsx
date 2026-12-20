"use client";

import type { ReactNode } from "react";
import {
    DsfrProviderBase,
    StartDsfrOnHydration
} from "@skygenesisenterprise/react-sds/next-app-router/DsfrProvider";
import { SdsLink } from "./SdsLink";

export function SdsProvider({ locale, children }: { locale: string; children: ReactNode }) {
    return (
        <DsfrProviderBase lang={locale} Link={SdsLink} defaultColorScheme="light">
            <StartDsfrOnHydration />
            {children}
        </DsfrProviderBase>
    );
}
