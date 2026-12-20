import { it, expect, describe } from "vitest";
import {
    resolveModuleIdToSDSComponents,
    REACT_SDS_MODULE_TO_SDS_COMPONENTS,
    SDS_COMPONENTS_CASCADE_ORDER
} from "../../../../src/bin/only-include-css-of-used-components";

describe("resolveModuleIdToSDSComponents", () => {
    it("resolves a component module with its transitive dependencies", () => {
        const sdsComponents = resolveModuleIdToSDSComponents({ "moduleId": "Header" });

        expect(sdsComponents).not.toBe(undefined);

        for (const expected of ["header", "navigation", "modal", "logo", "search"]) {
            expect(sdsComponents).toContain(expected);
        }
    });

    it("resolves known non component modules to no component", () => {
        for (const moduleId of ["fr", "i18n", "spa", "mui", "next-appdir", "useIsDark"]) {
            expect(resolveModuleIdToSDSComponents({ moduleId })).toStrictEqual([]);
        }
    });

    it("resolves direct sds component stylesheet imports", () => {
        expect(
            resolveModuleIdToSDSComponents({ "moduleId": "sds/component/table" })
        ).toStrictEqual(["table"]);

        expect(
            resolveModuleIdToSDSComponents({ "moduleId": "sds/utility/colors" })
        ).toStrictEqual([]);
    });

    it("returns undefined for unknown component looking modules", () => {
        expect(resolveModuleIdToSDSComponents({ "moduleId": "BrandNewComponent" })).toBe(
            undefined
        );
    });

    it("only maps to components that exist in the cascade order", () => {
        for (const sdsComponents of Object.values(REACT_SDS_MODULE_TO_SDS_COMPONENTS)) {
            for (const componentName of sdsComponents) {
                expect(SDS_COMPONENTS_CASCADE_ORDER).toContain(componentName);
            }
        }
    });
});

describe("resolveModuleIdToSDSComponents, modules rendering SDS markup", () => {
    it("resolves the modules that render SDS markup without being components", () => {
        // src/link.tsx renders a `fr-link` button when the Link is a button.
        expect(resolveModuleIdToSDSComponents({ "moduleId": "link" })).toStrictEqual(["link"]);

        // src/shared/Fieldset.tsx renders fr-fieldset, fr-label, fr-hint-text and fr-radio-rich.
        const sdsComponents = resolveModuleIdToSDSComponents({ "moduleId": "shared" });

        for (const expected of ["form", "radio", "checkbox"]) {
            expect(sdsComponents).toContain(expected);
        }
    });

    it("returns undefined for an unknown sds component stylesheet", () => {
        expect(resolveModuleIdToSDSComponents({ "moduleId": "sds/component/brandNew" })).toBe(
            undefined
        );
    });

    it("returns undefined for an unknown lowercase module", () => {
        for (const moduleId of ["v", "dist"]) {
            expect(resolveModuleIdToSDSComponents({ moduleId })).toBe(undefined);
        }
    });
});
