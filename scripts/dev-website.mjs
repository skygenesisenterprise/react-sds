#!/usr/bin/env node
/**
 * Development runner for templates/website.
 *
 * 1. Builds React SDS once so `dist/` exists.
 * 2. Watches TypeScript sources with `tsc -w -p src`.
 * 3. Copies stylesheet and asset edits from `src/` to `dist/` so Next.js can
 *    pick them up without a full rebuild.
 * 4. Starts the Next.js preview in templates/website.
 */
import { spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, watch } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const templateDir = join(rootDir, "templates", "website");
const pnpm = process.platform === "win32" ? "pnpm.cmd" : "pnpm";

function run(command, args, options = {}) {
    return spawnSync(command, args, { cwd: rootDir, stdio: "inherit", ...options });
}

function copyToDist(sourceDir) {
    const targetDir = join(rootDir, "dist", relative(join(rootDir, "src"), sourceDir));
    if (!existsSync(sourceDir)) {
        return;
    }
    mkdirSync(targetDir, { recursive: true });
    cpSync(sourceDir, targetDir, { recursive: true });
}

const initialBuild = run(pnpm, ["build"]);
if (initialBuild.status !== 0) {
    process.exit(initialBuild.status ?? 1);
}

const watchers = [];
const children = [];

for (const relativeDir of ["styles", "assets"]) {
    const sourceDir = join(rootDir, "src", relativeDir);
    if (!existsSync(sourceDir)) {
        continue;
    }

    try {
        const watcher = watch(sourceDir, { recursive: true }, () => {
            copyToDist(sourceDir);
        });
        watchers.push(watcher);
    } catch (error) {
        console.warn(
            `[website] Recursive watch is not available for src/${relativeDir}: ${
                error instanceof Error ? error.message : String(error)
            }`
        );
    }
}

function startChild(command, args, cwd) {
    const child = spawn(command, args, { cwd, stdio: "inherit" });
    children.push(child);
    return child;
}

const tsc = startChild(pnpm, ["exec", "tsc", "-w", "-p", "src"], rootDir);
const next = startChild(pnpm, ["exec", "next", "dev"], templateDir);

let ExitCode = 0;

for (const child of [tsc, next]) {
    child.on("exit", code => {
        if (code !== null && code !== 0) {
            ExitCode = code;
        }
    });
}

function shutdown() {
    for (const watcher of watchers) {
        watcher.close();
    }
    for (const child of children) {
        if (!child.killed) {
            child.kill("SIGTERM");
        }
    }
    process.exit(ExitCode);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

next.on("exit", code => {
    ExitCode = code ?? ExitCode;
    shutdown();
});
