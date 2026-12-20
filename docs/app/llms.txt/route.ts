import { source } from "@/lib/source";

// All data comes from the filesystem MDX source at build time.
// "force-static" lets static exports emit this build-time content and is a
// no-op change for the standalone server.
export const dynamic = "force-static";

const baseUrl = "https://github.com/skygenesisenterprise/react-sds";

export function GET() {
    const pages = source.getPages();
    const docsPages = pages.filter(page => !page.url.startsWith("/docs/api/"));

    const lines = [
        "# SDS React Documentation",
        "",
        "> SDS React is the React/React Native toolkit for the Sky Design System by Sky Genesis Enterprise. Inherited topic pages under this documentation source are pending replacement.",
        "",
        "## Docs",
        "",
        ...docsPages.map(
            page =>
                `- [${page.data.title}](${baseUrl}${page.url})${page.data.description ? `: ${page.data.description}` : ""}`
        ),
        "",
        "## API Reference",
        "",
        `- [OpenAPI Specification](${baseUrl}/openapi.json): Complete API reference in OpenAPI format`,
        "",
        "## Full Documentation",
        "",
        `- [llms-full.txt](${baseUrl}/llms-full.txt): All documentation pages as plain text`
    ];

    return new Response(lines.join("\n"));
}
