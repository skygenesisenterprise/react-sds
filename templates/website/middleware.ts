import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";
import { routing } from "@/i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname;
    const locale =
        routing.locales.find(
            candidate => pathname === `/${candidate}` || pathname.startsWith(`/${candidate}/`)
        ) ?? routing.defaultLocale;

    request.headers.set("x-sds-pathname", pathname);
    request.headers.set("x-sds-locale", locale);

    return intlMiddleware(request);
}

export const config = {
    matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"]
};
