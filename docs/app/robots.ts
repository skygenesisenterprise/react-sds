import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/"
        },
        sitemap: "https://github.com/skygenesisenterprise/react-sds/sitemap.xml"
    };
}

// Required by `output: "export"` so the route is emitted as a static file.
export const dynamic = "force-static";
