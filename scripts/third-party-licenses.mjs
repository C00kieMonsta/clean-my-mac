#!/usr/bin/env node
// Writes the license texts of every Rust crate and npm package shipped in the app.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const tauriDir = join(repoRoot, "apps/desktop/src-tauri");
const desktopDir = join(repoRoot, "apps/desktop");
const outFile = join(tauriDir, "licenses/THIRD_PARTY_LICENSES.txt");
const targets = ["aarch64-apple-darwin", "x86_64-apple-darwin"];
const licenseFile = /^(licen[cs]e|copying|notice|unlicense|copyright)([-._].*)?$/i;

function licenseTexts(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && licenseFile.test(entry.name))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((entry) => readFileSync(join(dir, entry.name), "utf8").replace(/\r\n/g, "\n").trim());
}

function rustPackages() {
  const found = new Map();
  for (const target of targets) {
    const metadata = JSON.parse(
      execFileSync(
        "cargo",
        ["metadata", "--format-version", "1", "--locked", "--filter-platform", target],
        { cwd: tauriDir, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 },
      ),
    );
    const nodes = new Map(metadata.resolve.nodes.map((node) => [node.id, node]));
    const packages = new Map(metadata.packages.map((pkg) => [pkg.id, pkg]));
    const root = metadata.resolve.root;
    const stack = [root];
    const seen = new Set();
    while (stack.length) {
      const id = stack.pop();
      if (seen.has(id)) continue;
      seen.add(id);
      for (const dep of nodes.get(id).deps) {
        // Build-only crates do not ship in the binary.
        if (dep.dep_kinds.some((kind) => kind.kind === null)) stack.push(dep.pkg);
      }
    }
    seen.delete(root);
    for (const id of seen) {
      const pkg = packages.get(id);
      found.set(`${pkg.name}@${pkg.version}`, {
        name: pkg.name,
        version: pkg.version,
        license: pkg.license ?? (pkg.license_file ? `see ${pkg.license_file}` : "UNKNOWN"),
        source: pkg.repository ?? `https://crates.io/crates/${pkg.name}/${pkg.version}`,
        texts: licenseTexts(dirname(pkg.manifest_path)),
      });
    }
  }
  return [...found.values()];
}

function npmPackages() {
  const found = new Map();
  const visit = (fromDir, name) => {
    let manifestPath;
    try {
      manifestPath = createRequire(join(fromDir, "noop.js")).resolve(`${name}/package.json`);
    } catch {
      // Some packages do not export package.json; find it on the node_modules path instead.
      let dir = fromDir;
      while (dir !== dirname(dir)) {
        const candidate = join(dir, "node_modules", name, "package.json");
        if (existsSync(candidate)) {
          manifestPath = candidate;
          break;
        }
        dir = dirname(dir);
      }
    }
    if (!manifestPath) throw new Error(`Cannot resolve ${name} from ${fromDir}`);
    const pkgDir = realpathSync(dirname(manifestPath));
    const pkg = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"));
    const key = `${pkg.name}@${pkg.version}`;
    if (found.has(key)) return;
    const workspace = pkg.name.startsWith("@clean-my-mac/");
    if (!workspace) {
      const repository = typeof pkg.repository === "string" ? pkg.repository : pkg.repository?.url;
      found.set(key, {
        name: pkg.name,
        version: pkg.version,
        license: typeof pkg.license === "string" ? pkg.license : (pkg.license?.type ?? "UNKNOWN"),
        source: repository ?? `https://www.npmjs.com/package/${pkg.name}/v/${pkg.version}`,
        texts: licenseTexts(pkgDir),
      });
    } else {
      found.set(key, null);
    }
    for (const dep of Object.keys(pkg.dependencies ?? {})) visit(pkgDir, dep);
  };
  const desktop = JSON.parse(readFileSync(join(desktopDir, "package.json"), "utf8"));
  for (const dep of Object.keys(desktop.dependencies ?? {})) visit(desktopDir, dep);
  return [...found.values()].filter(Boolean);
}

function render(title, packages) {
  packages.sort((a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version));
  // Group packages by license text so each distinct text appears once.
  const groups = new Map();
  const add = (key, text, pkg) => {
    if (!groups.has(key)) groups.set(key, { text, members: [] });
    groups.get(key).members.push(pkg);
  };
  for (const pkg of packages) {
    if (!pkg.texts.length) {
      add(`missing:${pkg.license}`, null, pkg);
      continue;
    }
    for (const text of new Set(pkg.texts)) add(text.replace(/\s+/g, " "), text, pkg);
  }
  const rule = "=".repeat(78);
  const index = packages.map((p) => `${p.name} ${p.version} (${p.license})\n  ${p.source}`).join("\n");
  const parts = [`${rule}\n${title} (${packages.length} packages)\n${rule}\n\n${index}`];
  for (const { text, members } of groups.values()) {
    const header = members.map((p) => `${p.name} ${p.version}`).join(", ");
    const body =
      text ??
      `No license file is included in the published package. The package declares ${members[0].license}. See the source link in the index above for the full terms.`;
    parts.push(`${"-".repeat(78)}\nApplies to: ${header}\n${"-".repeat(78)}\n\n${body}`);
  }
  return parts.join("\n\n");
}

const rust = rustPackages();
const npm = npmPackages();
const preamble = `Clean My Mac third-party notices

Clean My Mac is distributed under the MIT License (see LICENSE). The app
includes the third-party software listed below, each under its own license.

Packages licensed under the Mozilla Public License 2.0 are included unmodified.
Their source code is available at the links listed with each package.

Generated by scripts/third-party-licenses.mjs. Do not edit by hand.`;

writeFileSync(
  outFile,
  `${preamble}\n\n${render("Rust crates", rust)}\n\n${render("JavaScript packages", npm)}\n`,
);
const missing = [...rust, ...npm].filter((p) => !p.texts.length).map((p) => `${p.name}@${p.version}`);
console.log(`Wrote ${outFile}: ${rust.length} crates, ${npm.length} npm packages.`);
if (missing.length) console.log(`No license file shipped by: ${missing.join(", ")}`);
