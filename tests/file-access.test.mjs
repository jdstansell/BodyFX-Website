// File access test: checks which files in this folder the website will serve.
//  - Private files (docs, config, drafts, source photos, scripts, archives) must be
//    kept off the site by .assetsignore, which make-upload.mjs uses to build upload/.
//  - Every local file the pages link to must exist and must NOT be ignored.
//  - Every file that will be published must be a normal website file type.
//
// Run from the site folder:  node --test tests/file-access.test.mjs
// No packages needed (uses Node's built-in test runner).

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync, statSync, mkdtempSync, rmSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";
import { SITE, isIgnored, listFiles, makeUpload } from "../make-upload.mjs";

// Pages in the proposed site map (README.md) that are linked but not built yet.
// Remove a name from this list once its page exists.
const PENDING_PAGES = [];

// Files that must never be reachable on the website.
const MUST_BE_PRIVATE = [
  ".git",
  ".gitignore",
  ".assetsignore",
  "wrangler.jsonc",
  "README.md",
  "CONTENT.md",
  "DNS-RECORDS.md",
  "gitstart.bat",
  "make-upload.mjs",
  "make-upload.bat",
  "upload",
  "drafts",
  "media",
  "tests",
];

// Files the site cannot work without.
const MUST_BE_PUBLIC = [
  "index.html",
  "404.html",
  "styles.css",
  "nav.js",
  "robots.txt",
  "sitemap.xml",
  "barlow-condensed-700.woff2",
  "inter-var.woff2",
];

// File types a published file may have. Anything else that isn't ignored is a leak.
const PUBLIC_TYPES = new Set([
  ".html", ".css", ".js", ".txt", ".xml", ".ico", ".webmanifest",
  ".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg", ".gif", ".woff2",
]);
// Cloudflare reads these itself; they are never served as files.
const CLOUDFLARE_CONFIG = new Set(["_headers", "_redirects"]);

// Local files referenced by href/src in HTML and url() in CSS.
function localReferences() {
  const refs = [];
  const sources = readdirSync(SITE).filter((f) => /\.(html|css)$/.test(f) && !isIgnored(f));
  for (const file of sources) {
    const text = readFileSync(join(SITE, file), "utf8");
    const found = [
      ...text.matchAll(/\b(?:href|src)\s*=\s*"([^"]*)"/g),
      ...text.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g),
    ].map((m) => m[1]);
    for (const raw of found) {
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(raw) || raw === "") continue; // external, data:, tel:, anchors
      const target = decodeURIComponent(raw.split(/[?#]/)[0]).replace(/^\//, "");
      if (target) refs.push({ from: file, target });
    }
  }
  return refs;
}

// --- tests -----------------------------------------------------------------

test(".assetsignore exists", () => {
  assert.ok(existsSync(join(SITE, ".assetsignore")));
});

test("private files are blocked from the website", () => {
  const leaked = MUST_BE_PRIVATE.filter((name) => !isIgnored(name));
  assert.deepEqual(leaked, [], `Add these to .assetsignore: ${leaked.join(", ")}`);
});

test("files inside private folders are blocked too", () => {
  for (const folder of ["drafts", "media", "tests", "upload"]) {
    if (!existsSync(join(SITE, folder))) continue;
    for (const name of readdirSync(join(SITE, folder))) {
      assert.ok(isIgnored(`${folder}/${name}`), `${folder}/${name} would be published`);
    }
  }
});

test("required site files exist and are public", () => {
  for (const name of MUST_BE_PUBLIC) {
    assert.ok(existsSync(join(SITE, name)), `${name} is missing`);
    assert.ok(statSync(join(SITE, name)).size > 0, `${name} is empty`);
    assert.ok(!isIgnored(name), `${name} is blocked by .assetsignore`);
  }
});

test("every published file is a normal website file type", () => {
  const unexpected = listFiles().filter(
    (f) => !CLOUDFLARE_CONFIG.has(f) && !PUBLIC_TYPES.has(extname(f).toLowerCase()),
  );
  assert.deepEqual(
    unexpected,
    [],
    `These would be published. Add them to .assetsignore or remove them: ${unexpected.join(", ")}`,
  );
});

test("published files sit in the main folder (no subfolders)", () => {
  const nested = listFiles().filter((f) => f.includes("/"));
  assert.deepEqual(nested, [], `Move these into the main folder or ignore them: ${nested.join(", ")}`);
});

test("every local link and asset points to a published file", () => {
  const broken = [];
  for (const { from, target } of localReferences()) {
    if (PENDING_PAGES.includes(target)) continue;
    if (!existsSync(join(SITE, target))) broken.push(`${from} -> ${target} (missing)`);
    else if (isIgnored(target)) broken.push(`${from} -> ${target} (blocked by .assetsignore)`);
  }
  assert.deepEqual([...new Set(broken)], []);
});

test("pending pages are still pending", (t) => {
  const built = PENDING_PAGES.filter((p) => existsSync(join(SITE, p)));
  if (built.length) t.diagnostic(`Now built, remove from PENDING_PAGES: ${built.join(", ")}`);
  assert.deepEqual(built, [], `Remove from PENDING_PAGES: ${built.join(", ")}`);
});

test("every sitemap URL maps to a published page", () => {
  const xml = readFileSync(join(SITE, "sitemap.xml"), "utf8");
  const paths = [...xml.matchAll(/<loc>https?:\/\/[^/<]+\/?([^<]*)<\/loc>/g)].map((m) => m[1]);
  assert.ok(paths.length > 0, "sitemap.xml has no URLs");
  for (const path of paths) {
    const file = path === "" ? "index.html" : `${path.replace(/\/$/, "")}.html`;
    assert.ok(existsSync(join(SITE, file)), `sitemap URL /${path} has no ${file}`);
    assert.ok(!isIgnored(file), `sitemap URL /${path}: ${file} is blocked by .assetsignore`);
  }
});

test("the upload folder gets exactly the published files", () => {
  const target = mkdtempSync(join(tmpdir(), "bodyfx-upload-"));
  try {
    const copied = makeUpload(target);
    const uploaded = readdirSync(target, { recursive: true, withFileTypes: true })
      .filter((e) => e.isFile())
      .map((e) => join(e.parentPath, e.name).slice(target.length + 1).replaceAll("\\", "/"))
      .sort();
    assert.deepEqual(uploaded, [...copied].sort());
    for (const name of MUST_BE_PUBLIC) assert.ok(uploaded.includes(name), `${name} missing from upload`);
    const leaked = uploaded.filter((f) => MUST_BE_PRIVATE.some((p) => f === p || f.startsWith(`${p}/`)));
    assert.deepEqual(leaked, [], `Private files in upload: ${leaked.join(", ")}`);
  } finally {
    rmSync(target, { recursive: true, force: true });
  }
});

test("every link to a section (page.html#id) finds that section", () => {
  const missing = [];
  const pages = readdirSync(SITE).filter((f) => f.endsWith(".html") && !isIgnored(f));
  const ids = new Map(pages.map((f) => [f, new Set([...readFileSync(join(SITE, f), "utf8").matchAll(/id="([^"]+)"/g)].map((m) => m[1]))]));
  for (const from of pages) {
    const text = readFileSync(join(SITE, from), "utf8");
    for (const [, target, id] of text.matchAll(/href="([a-z0-9-]*.html)?#([^"]+)"/g)) {
      const page = target || from;
      if (ids.has(page) && !ids.get(page).has(id)) missing.push(`${from} -> ${page}#${id}`);
    }
  }
  assert.deepEqual([...new Set(missing)], []);
});
