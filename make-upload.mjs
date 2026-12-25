// Builds the upload/ folder for Cloudflare Pages: a copy of only the files the
// website should serve. Everything listed in .assetsignore is left out.
//
// Cloudflare Pages publishes every file in the folder it is given, so never
// upload this main folder itself; it holds the docs, drafts and source photos.
//
// Run from the site folder:  node make-upload.mjs   (or double-click make-upload.bat)
// Then drag the upload folder into the Pages project, or run
// npx wrangler pages deploy

import { readFileSync, readdirSync, rmSync, mkdirSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const SITE = dirname(fileURLToPath(import.meta.url));
export const UPLOAD = join(SITE, "upload");

// --- .assetsignore (gitignore syntax, the subset this folder uses) ---------

function globToRegExp(glob) {
  const body = glob
    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
    .replace(/\*\*/g, "\u0000")
    .replace(/\*/g, "[^/]*")
    .replace(/\?/g, "[^/]")
    .replace(/\u0000/g, ".*");
  return new RegExp(`^${body}$`);
}

function loadIgnoreRules() {
  return readFileSync(join(SITE, ".assetsignore"), "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => {
      const negate = line.startsWith("!");
      let pattern = negate ? line.slice(1) : line;
      const anchored = pattern.startsWith("/") || pattern.replace(/\/$/, "").includes("/");
      pattern = pattern.replace(/^\//, "").replace(/\/$/, "");
      return { negate, anchored, re: globToRegExp(pattern) };
    });
}

const RULES = loadIgnoreRules();

// A path is ignored if it, or any folder above it, matches the last applicable rule.
export function isIgnored(relPath) {
  const parts = relPath.split("/");
  for (let i = 1; i <= parts.length; i++) {
    const prefix = parts.slice(0, i).join("/");
    const name = parts[i - 1];
    let ignored = false;
    for (const rule of RULES) {
      const hit = rule.anchored ? rule.re.test(prefix) : rule.re.test(name);
      if (hit) ignored = !rule.negate;
    }
    if (ignored) return true;
  }
  return false;
}

// Every file the website will serve, as paths relative to the site folder.
export function listFiles(dir = SITE, rel = "") {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const relPath = rel ? `${rel}/${entry.name}` : entry.name;
    if (isIgnored(relPath)) continue; // nothing under an ignored folder is served
    if (entry.isDirectory()) out.push(...listFiles(join(dir, entry.name), relPath));
    else out.push(relPath);
  }
  return out;
}

// Empties `target` and copies the published files into it.
export function makeUpload(target = UPLOAD) {
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  const files = listFiles();
  for (const file of files) {
    mkdirSync(dirname(join(target, file)), { recursive: true });
    copyFileSync(join(SITE, file), join(target, file));
  }
  return files;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = makeUpload();
  console.log(`upload/ is ready: ${files.length} files`);
  for (const file of files) console.log(`  ${file}`);
}
