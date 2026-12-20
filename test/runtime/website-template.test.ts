import { describe, it, expect } from "vitest";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const templateRoot = join(process.cwd(), "templates", "website");

function readJson(relativePath: string) {
    return JSON.parse(readFileSync(join(templateRoot, relativePath), "utf8"));
}

function listSourceFiles(dir: string): string[] {
    return readdirSync(dir).flatMap(entry => {
        const path = join(dir, entry);
        if (statSync(path).isDirectory()) {
            return entry === "node_modules" || entry === ".next" ? [] : listSourceFiles(path);
        }
        return /\.(ts|tsx|css)$/.test(entry) ? [path] : [];
    });
}

describe("website template", () => {
    it("consumes React SDS as a private workspace package", () => {
        const pkg = readJson("package.json");
        expect(pkg.private).toBe(true);
        expect(pkg.dependencies["@skygenesisenterprise/react-sds"]).toBe("workspace:*");
        expect(existsSync(join(templateRoot, "next.config.ts"))).toBe(true);
        expect(existsSync(join(templateRoot, "i18n", "routing.ts"))).toBe(true);
        expect(existsSync(join(templateRoot, "i18n", "request.ts"))).toBe(true);
    });

    it("keeps styling inside React SDS", () => {
        expect(existsSync(join(templateRoot, "app", "globals.css"))).toBe(false);
        const files = listSourceFiles(join(templateRoot, "app")).concat(
            listSourceFiles(join(templateRoot, "components"))
        );
        for (const file of files) {
            const content = readFileSync(file, "utf8");
            expect(content).not.toMatch(/\.\.\/\.\.\/\.\.\/src\//);
            expect(content).not.toMatch(/globals\.css/);
            expect(content).not.toMatch(/tailwind|shadcn/i);
        }
        const rootLayout = readFileSync(join(templateRoot, "app", "layout.tsx"), "utf8");
        expect(rootLayout).toContain('import "@skygenesisenterprise/react-sds/main.css"');
    });

    it("ships the required localized routes and catalogs", () => {
        const requiredPages = [
            "page.tsx",
            "products/page.tsx",
            "solutions/page.tsx",
            "developers/page.tsx",
            "news/page.tsx",
            "about/page.tsx",
            "contact/page.tsx"
        ];
        const localeRoot = join(templateRoot, "app", "(public)", "[locale]");
        for (const page of requiredPages) {
            expect(existsSync(join(localeRoot, page))).toBe(true);
        }

        const fr = readJson("messages/fr.json");
        const en = readJson("messages/en.json");
        expect(Object.keys(fr).sort()).toEqual(Object.keys(en).sort());
        expect(fr.news.articles["react-sds-1-1"].title).toBeTruthy();
        expect(en.news.articles["react-sds-1-1"].title).toBeTruthy();
    });

    it("does not copy the reference repository identity or business code", () => {
        const files = listSourceFiles(join(templateRoot, "app")).concat(
            listSourceFiles(join(templateRoot, "components")),
            listSourceFiles(join(templateRoot, "lib"))
        );
        for (const file of files) {
            const content = readFileSync(file, "utf8");
            expect(content).not.toMatch(/ZenthCloud|zenthcloud|gouvernement\.fr/i);
        }
    });
});
