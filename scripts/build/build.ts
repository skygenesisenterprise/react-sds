import { tsc } from "../tools/tsc";
import { getProjectRoot } from "../../src/bin/tools/getProjectRoot";
import { join as pathJoin, basename as pathBasename } from "path";
import * as fs from "fs";
import { getPatchedRawCssCodeForCompatWithRemixIcon, collectIcons } from "./icons";
import { cssToTs } from "./cssToTs";
import {
    PATH_OF_PATCHED_RAW_CSS_CODE_FOR_COMPAT_WITH_REMIXICON_RELATIVE_TO_SDS,
    PATH_OF_ICONS_JSON
} from "../../src/bin/only-include-used-icons";
import { updatePackageJsonExports } from "./list-exports";
import * as child_process from "child_process";
import { patchCssForMui } from "./patchCssForMui";
import yargsParser from "yargs-parser";

function removeCharset(rawCssCode: string): string {
    return rawCssCode.replace(/@charset "UTF-8";\s*/g, "");
}

(async () => {
    const argv = yargsParser(process.argv.slice(2));

    const isPrePublish = argv["prePublish"] === true;

    const projectRootDirPath = getProjectRoot();

    const sdsDirPath = pathJoin(projectRootDirPath, "sds");

    if (fs.existsSync(sdsDirPath)) {
        fs.rmSync(sdsDirPath, { "recursive": true, "force": true });
    }

    const nodeModuleDirPath = pathJoin(projectRootDirPath, "node_modules");

    fs.cpSync(pathJoin(nodeModuleDirPath, "@gouvfr", "dsfr", "dist"), sdsDirPath, {
        "recursive": true
    });

    fs.cpSync(
        pathJoin(__dirname, "marianne-index.css"),
        pathJoin(sdsDirPath, "fonts", "index.css")
    );

    {
        const iconsDirPath = pathJoin(sdsDirPath, "utility", "icons");

        (
            [
                ["icons.main.css", "icons.css"],
                ["icons.main.min.css", "icons.min.css"]
            ] as const
        ).forEach(([sourceBasename, targetBasename]) =>
            fs.copyFileSync(
                pathJoin(iconsDirPath, sourceBasename),
                pathJoin(iconsDirPath, targetBasename)
            )
        );
    }

    const rawSDSCssCode = ["dsfr.main.css", "dsfr.print.css"]
        .map(fileBasename =>
            removeCharset(fs.readFileSync(pathJoin(sdsDirPath, fileBasename)).toString("utf8"))
        )
        .join("\n");

    fs.writeFileSync(
        pathJoin(
            sdsDirPath,
            PATH_OF_PATCHED_RAW_CSS_CODE_FOR_COMPAT_WITH_REMIXICON_RELATIVE_TO_SDS
        ),
        Buffer.from(
            getPatchedRawCssCodeForCompatWithRemixIcon({
                "rawCssCode": rawSDSCssCode
            }),
            "utf8"
        )
    );

    {
        const { rawSDSCssCodePatchedForMui, rawSDSCssCodePatchedForMuiMinified } = patchCssForMui(
            { rawSDSCssCode }
        );

        (
            [
                [rawSDSCssCodePatchedForMui, ".css"],
                [rawSDSCssCodePatchedForMuiMinified, ".min.css"]
            ] as const
        ).forEach(([rawCssCode, ext]) =>
            fs.writeFileSync(pathJoin(sdsDirPath, `sds${ext}`), Buffer.from(rawCssCode, "utf8"))
        );
    }

    // Rebrand the upstream asset filenames shipped in the legacy asset tree so
    // the public package does not expose the old design-system name.
    for (const fileName of fs.readdirSync(sdsDirPath)) {
        if (!fileName.startsWith("dsfr.")) continue;
        if (fileName === "dsfr.css" || fileName === "dsfr.min.css") continue;
        fs.renameSync(
            pathJoin(sdsDirPath, fileName),
            pathJoin(sdsDirPath, `sds.${fileName.slice("dsfr.".length)}`)
        );
    }

    // The runtime reads its configuration from `window[config.namespace]` and
    // exposes its API on the same global. Align it with the SDS global name
    // used by the React wrappers (`window.sds`).
    for (const fileName of fs.readdirSync(sdsDirPath)) {
        if (!fileName.endsWith(".js")) continue;
        const filePath = pathJoin(sdsDirPath, fileName);
        const code = fs.readFileSync(filePath, "utf8");
        const patchedCode = code.replace(
            /namespace:\s*(['"])dsfr\1/g,
            (_, quote: string) => `namespace: ${quote}sds${quote}`
        );
        if (patchedCode !== code) fs.writeFileSync(filePath, patchedCode);
    }

    const icons = await collectIcons({
        "remixiconDirPath": pathJoin(nodeModuleDirPath, "remixicon"),
        "iconsCssRawCode": fs
            .readFileSync(pathJoin(sdsDirPath, "utility", "icons", "icons.css"))
            .toString("utf8")
    });

    fs.writeFileSync(
        pathJoin(sdsDirPath, PATH_OF_ICONS_JSON),
        Buffer.from(JSON.stringify(icons, null, 2), "utf8")
    );

    const distDirPath = pathJoin(projectRootDirPath, "dist");

    if (fs.existsSync(distDirPath)) {
        fs.rmSync(distDirPath, { "recursive": true, "force": true });
    }

    cssToTs({
        icons,
        "generatedDirPath": pathJoin(projectRootDirPath, "src", "fr", "generatedFromCss"),
        rawSDSCssCode
    });

    await tsc({
        "tsconfigDirPath": pathJoin(projectRootDirPath, "src", "bin"),
        "doWatch": false
    });

    fs.cpSync(pathJoin(__dirname, "main.css"), pathJoin(distDirPath, "main.css"));
    fs.cpSync(
        pathJoin(__dirname, "early-color-scheme.js"),
        pathJoin(distDirPath, "early-color-scheme.js")
    );

    // SDS CSS foundation (src/styles/**) — published as `@skygenesisenterprise/react-sds/styles/*`
    // and consumed by `main.css` (relative @imports).
    fs.cpSync(pathJoin(projectRootDirPath, "src", "styles"), pathJoin(distDirPath, "styles"), {
        "recursive": true
    });

    fs.cpSync(pathJoin(sdsDirPath, "favicon"), pathJoin(distDirPath, "favicon"), {
        "recursive": true
    });

    Object.entries<string>(
        JSON.parse(fs.readFileSync(pathJoin(getProjectRoot(), "package.json")).toString("utf8"))[
            "bin"
        ]
    ).forEach(([, scriptPath]) =>
        child_process.execSync(`chmod +x ${scriptPath}`, {
            "cwd": getProjectRoot()
        })
    );

    await tsc({
        "tsconfigDirPath": pathJoin(projectRootDirPath, "src"),
        "doWatch": false
    });

    {
        const assertSrcDirPath = pathJoin(projectRootDirPath, "src", "assets");

        fs.cpSync(
            assertSrcDirPath,
            pathJoin(
                projectRootDirPath,
                JSON.parse(
                    fs.readFileSync(pathJoin(projectRootDirPath, "tsproject.json")).toString("utf8")
                )["compilerOptions"]["outDir"],
                pathBasename(assertSrcDirPath)
            ),
            { "recursive": true }
        );
    }

    // Recompute the `exports` map of the root package.json from the actual files emitted
    // in `dist/`. Every declared target is therefore guaranteed to exist, and the
    // `dist/package.json` written below (for local linking) derives from it. See
    // `scripts/build/list-exports.ts` for why a `"./*"` wildcard cannot work here.
    updatePackageJsonExports({ projectRootDirPath });

    //NOTE: From here it's only for local linking, required for storybook and running integration apps.

    local_testing: {
        if (isPrePublish) {
            break local_testing;
        }

        {
            let modifiedPackageJsonContent = fs
                .readFileSync(pathJoin(projectRootDirPath, "package.json"))
                .toString("utf8");

            modifiedPackageJsonContent = (() => {
                const o = JSON.parse(modifiedPackageJsonContent);

                delete o.files;

                return JSON.stringify(o, null, 2);
            })();

            modifiedPackageJsonContent = modifiedPackageJsonContent
                .replace(/"dist\//g, '"')
                .replace(/"\.\/dist\//g, '"./')
                .replace(/"!dist\//g, '"!')
                .replace(/"!\.\/dist\//g, '"!./');

            fs.writeFileSync(
                pathJoin(distDirPath, "package.json"),
                Buffer.from(modifiedPackageJsonContent, "utf8")
            );
        }

        fs.cpSync(sdsDirPath, pathJoin(distDirPath, "sds"), { "recursive": true });
        fs.rmSync(sdsDirPath, { "recursive": true });
        fs.cpSync(pathJoin(projectRootDirPath, "src"), pathJoin(distDirPath, "src"), {
            "recursive": true
        });
    }
})();
