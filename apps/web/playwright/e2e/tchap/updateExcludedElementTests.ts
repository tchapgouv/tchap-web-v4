/*

Command : pnpm dlx tsx ./playwright/e2e/tchap/updateExcludedElementTests.ts
Run after a test run that used the blob reporter, e.g.:
pnpm test:playwright --project=Chrome --workers=3 --retries=2 --trace=off --reporter=blob
Reads the failed tests from the blob reports in apps/web/blob-report
(override with --blob-dir=..., e.g. in CI: --blob-dir=../../all-blob-reports).

In CI use the option --print to only print the result that can be copy/pasted

*/

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(scriptDir, "../../..");
const exclusionsFile = path.join(scriptDir, "excludedElementTests.ts");
const changelogFile = path.join(scriptDir, "excludedElementTests.changelog.md");

const changelogHeader = [
    "# Changelog — excludedElementTests.ts",
    "",
    "Known-failure exclusion updates recorded by `updateExcludedElementTests.ts`, newest first.",
    "Each section is grouped by run date, git commit and branch.",
    "",
].join("\n");

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const printOnly = args.includes("--print");
const blobDirArg = args.find((arg) => arg.startsWith("--blob-dir="));
const blobDir = path.resolve(webRoot, blobDirArg?.slice("--blob-dir=".length) ?? "blob-report");
const projectArgs = args.filter((arg) => arg.startsWith("--project="));

interface ListedSpec {
    id: string;
    title: string;
    tags?: string[];
    tests?: { projectName?: string }[];
}

interface ListedSuite {
    title: string;
    tags?: string[];
    specs?: ListedSpec[];
    suites?: ListedSuite[];
}

interface FailedTest {
    parts: string[];
    grepTitle: string;
}

function escapeRegExp(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Playwright matches grep/grepInvert against _grepTitleWithTags(), which is
// "<project name> <file> <describe...> <test title> <@tags...>" — so patterns
// must allow the project-name prefix and trailing @tags.
function patternFromParts(parts: string[]): string {
    return "^(?:[^ ]+ )?" + parts.map(escapeRegExp).join(".*") + "(?: @[^ ]+)*$";
}

function normalizePattern(pattern: string): string {
    return pattern.startsWith("^") && !pattern.startsWith("^(?:[^ ]+ )?") ? "^(?:[^ ]+ )?" + pattern.slice(1) : pattern;
}

function withAt(tag: string): string {
    return tag.startsWith("@") ? tag : `@${tag}`;
}

function listTests(): Map<string, FailedTest> {
    const cli = path.resolve(webRoot, "../../node_modules/@playwright/test/cli.js");
    const listArgs = projectArgs.length > 0 ? projectArgs : ["--project=Chrome"];
    const output = execFileSync(
        process.execPath,
        [cli, "test", "playwright/e2e", "--list", "--reporter=json", ...listArgs],
        { cwd: webRoot, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
    );
    const report = JSON.parse(output) as { suites?: ListedSuite[] };
    const byId = new Map<string, FailedTest>();
    const walk = (suite: ListedSuite, titles: string[], tags: string[]): void => {
        const nextTitles = suite.title ? [...titles, suite.title] : titles;
        const nextTags = [...tags, ...(suite.tags ?? [])];
        for (const spec of suite.specs ?? []) {
            if (!byId.has(spec.id)) {
                const project = spec.tests?.[0]?.projectName;
                byId.set(spec.id, {
                    parts: [...nextTitles, spec.title],
                    grepTitle: [
                        project,
                        ...nextTitles,
                        spec.title,
                        ...nextTags.map(withAt),
                        ...(spec.tags ?? []).map(withAt),
                    ]
                        .filter(Boolean)
                        .join(" "),
                });
            }
        }
        for (const child of suite.suites ?? []) {
            walk(child, nextTitles, nextTags);
        }
    };
    for (const suite of report.suites ?? []) {
        walk(suite, [], []);
    }
    return byId;
}

interface BlobZipFile {
    entries(): Promise<string[]>;
    read(entryName: string): Promise<Buffer>;
    close(): void;
}

interface BlobEvent {
    method?: string;
    params?: {
        test?: { testId?: string; expectedStatus?: string };
        result?: { status?: string };
    };
}

function listZipFiles(dir: string, depth = 0): string[] {
    if (depth > 3 || !fs.existsSync(dir)) {
        return [];
    }
    const files: string[] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            files.push(...listZipFiles(full, depth + 1));
        } else if (entry.name.endsWith(".zip")) {
            files.push(full);
        }
    }
    return files;
}

// Blob reports (report-*.zip written by --reporter=blob) contain a report.jsonl of reporter
// events; only the test ids are needed here (titles are mapped via --list). With retries, a
// test emits one onTestEnd per attempt; the last event per test id carries the final status,
// so only that one decides exclusion.
async function failedTestIdsFromBlobs(dir: string): Promise<string[]> {
    const require = createRequire(import.meta.url);
    const coreBundle = require(
        path.join(path.dirname(require.resolve("playwright-core/package.json")), "lib", "coreBundle.js"),
    ) as { utils: { ZipFile: new (file: string) => BlobZipFile } };
    const lastStatus = new Map<string, { status?: string; expectedStatus?: string }>();
    const zipPaths = listZipFiles(dir);
    let testEndEvents = 0;
    if (zipPaths.length === 0) {
        console.log(`::warning::No blob reports (*.zip) found in ${dir} — run the tests with --reporter=blob first`);
    }
    for (const zipPath of zipPaths) {
        const zip = new coreBundle.utils.ZipFile(zipPath);
        try {
            for (const entryName of await zip.entries()) {
                if (!entryName.endsWith(".jsonl")) {
                    continue;
                }
                const events = (await zip.read(entryName))
                    .toString("utf8")
                    .split("\n")
                    .filter((line) => line.length > 0)
                    .map((line) => JSON.parse(line) as BlobEvent);
                for (const event of events) {
                    const testId = event.params?.test?.testId;
                    if (event.method === "onTestEnd" && typeof testId === "string") {
                        testEndEvents++;
                        lastStatus.set(testId, {
                            status: event.params?.result?.status,
                            expectedStatus: event.params?.test?.expectedStatus,
                        });
                    }
                }
            }
        } finally {
            zip.close();
        }
    }
    const failed: string[] = [];
    for (const [testId, { status, expectedStatus }] of lastStatus) {
        if ((status === "failed" || status === "timedOut") && status !== expectedStatus) {
            failed.push(testId);
        }
    }
    console.log(
        `Blob dir ${dir}: ${zipPaths.length} zip(s), ${testEndEvents} onTestEnd event(s), ` +
            `${lastStatus.size} unique test id(s), ${failed.length} unexpectedly failed`,
    );
    return failed;
}

interface GitInfo {
    branch: string;
    hash: string;
    title: string;
}

function readGitInfo(): GitInfo {
    const git = (args: string[]): string => {
        try {
            return execFileSync("git", args, { cwd: webRoot, encoding: "utf8" }).trim();
        } catch {
            return "";
        }
    };
    return {
        branch: git(["rev-parse", "--abbrev-ref", "HEAD"]) || "unknown",
        hash: git(["rev-parse", "--short", "HEAD"]) || "unknown",
        title: git(["log", "-1", "--pretty=%s"]) || "unknown",
    };
}

function buildChangelogSection(added: string[], git: GitInfo): string {
    const date = new Date().toISOString().slice(0, 10);
    const details =
        added.length > 0
            ? `Added ${added.length} exclusion pattern(s) from the last run:\n\n${added.map((pattern) => `- \`${pattern}\``).join("\n")}`
            : "No new exclusion patterns (existing entries only normalized).";
    return `## ${date} — \`${git.hash}\` ${git.title} — branch \`${git.branch}\`\n\n${details}\n`;
}

function printCopyPasteBlock(added: string[]): void {
    const git = readGitInfo();
    console.log(`::group::Tchap e2e — ${added.length} new excluded test(s) to copy-paste`);
    console.log("Paste the patterns below into excludedElementTestPatternStrings in");
    console.log("apps/web/playwright/e2e/tchap/excludedElementTests.ts:");
    console.log("");
    console.log("```ts");
    console.log(added.map((pattern) => `    ${JSON.stringify(pattern)},`).join("\n") || "    // (no new patterns)");
    console.log("```");
    console.log("");
    console.log("Paste the section below at the top of");
    console.log("apps/web/playwright/e2e/tchap/excludedElementTests.changelog.md (after the header):");
    console.log("");
    console.log("```md");
    console.log(buildChangelogSection(added, git));
    console.log("```");
    console.log("::endgroup::");
}

function appendChangelog(added: string[], git: GitInfo): void {
    const section = `${buildChangelogSection(added, git)}\n`;
    const content = fs.existsSync(changelogFile) ? fs.readFileSync(changelogFile, "utf8") : changelogHeader;
    const firstSection = content.indexOf("\n## ");
    const updated =
        firstSection === -1
            ? `${content.replace(/\n*$/, "\n")}\n${section}`
            : `${content.slice(0, firstSection + 1)}${section}${content.slice(firstSection + 1)}`;
    fs.writeFileSync(changelogFile, updated);
    console.log(`Updated ${changelogFile}.`);
}

function readExistingPatterns(source: string): { patterns: string[]; start: number; end: number } {
    const arrayStart = "const excludedElementTestPatternStrings: string[] = [";
    const start = source.indexOf(arrayStart);
    if (start === -1) {
        throw new Error(`Cannot find "${arrayStart}" in ${exclusionsFile}`);
    }
    const endMatch = /\n[ \t]*\];/.exec(source.slice(start));
    if (!endMatch) {
        throw new Error(`Cannot find end of the exclusion array in ${exclusionsFile}`);
    }
    const end = start + endMatch.index;
    const block = source.slice(start + arrayStart.length, end);
    const patterns = [...block.matchAll(/"((?:\\.|[^"\\])*)"/g)].map((match) => JSON.parse(`"${match[1]}"`) as string);
    return { patterns, start, end };
}

async function main(): Promise<void> {
    const listed = listTests();
    const failed: FailedTest[] = [];
    const seen = new Set<string>();
    const failedIds = await failedTestIdsFromBlobs(blobDir);
    for (const id of failedIds) {
        const test = listed.get(id);
        if (test && !seen.has(test.grepTitle)) {
            seen.add(test.grepTitle);
            failed.push(test);
        }
    }
    if (failedIds.length > failed.length) {
        console.log(
            `::warning::${failedIds.length - failed.length} failed test id(s) did not match --list output ` +
                `(run the script on the same commit as the test run)`,
        );
    }

    const source = fs.readFileSync(exclusionsFile, "utf8");
    const { patterns: rawExisting, start, end } = readExistingPatterns(source);
    const existing = [...new Set(rawExisting.map(normalizePattern))].sort();
    const existingRegexps = existing.map((pattern) => new RegExp(pattern));

    const added: string[] = [];
    for (const test of failed) {
        if (existingRegexps.some((re) => re.test(test.grepTitle))) {
            continue;
        }
        const pattern = patternFromParts(test.parts);
        if (!existing.includes(pattern) && !added.includes(pattern)) {
            added.push(pattern);
        }
    }

    console.log(`Failed tests found: ${failed.length}`);
    console.log(`New exclusion patterns: ${added.length}`);
    for (const pattern of added) {
        console.log(`  + ${pattern}`);
    }

    const merged = [...new Set([...existing, ...added])].sort();
    if (JSON.stringify(merged) === JSON.stringify(existing)) {
        return;
    }
    if (printOnly) {
        printCopyPasteBlock(added);
        return;
    }
    if (dryRun) {
        console.log("Dry run: no changes written.");
        return;
    }

    const body = merged.map((pattern) => `    ${JSON.stringify(pattern)},`).join("\n");
    const updated = `${source.slice(0, start)}const excludedElementTestPatternStrings: string[] = [\n${body}\n${source.slice(end + 1)}`;
    fs.writeFileSync(exclusionsFile, updated);
    console.log(`Updated ${exclusionsFile} (${merged.length} patterns total).`);
    appendChangelog(added, readGitInfo());
}

await main();
