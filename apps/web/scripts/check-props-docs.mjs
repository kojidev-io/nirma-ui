// Memastikan props-docs.ts selalu sinkron dengan interface *Props di packages/ui.
// Jalankan: pnpm --filter web check:docs  (butuh Node >= 22.6, memakai --experimental-strip-types)
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";

const here = dirname(fileURLToPath(import.meta.url));
const componentsDir = join(here, "../../../packages/ui/src/components");
const docsFile = join(here, "../src/props-docs.ts");

// Re-run sendiri dengan flag strip-types agar props-docs.ts bisa diimpor langsung.
if (!process.execArgv.includes("--experimental-strip-types") && !process.features.typescript) {
  const r = spawnSync(process.execPath, ["--experimental-strip-types", "--no-warnings", ...process.argv.slice(1)], {
    stdio: "inherit",
  });
  process.exit(r.status ?? 1);
}

// Props yang sengaja tidak didokumentasikan sebagai baris tersendiri.
const IGNORE = {
  // Props internal / dokumentasi diwakili baris gabungan.
};

// Nama komponen di dokumentasi -> daftar nama prop terdokumentasi.
const { PROPS_DOCS } = await import(pathToFileURL(docsFile).href);
const documented = new Map();
for (const docs of Object.values(PROPS_DOCS)) {
  for (const doc of docs) {
    for (const comp of doc.component.split(" / ")) {
      const set = documented.get(comp) ?? new Set();
      for (const p of doc.props) for (const n of p.name.split(" / ")) set.add(n.trim());
      documented.set(comp, set);
    }
  }
}

// Ambil anggota langsung (indent 2 spasi) dari setiap `export interface XProps`.
function readInterfaces(source) {
  const out = [];
  const lines = source.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^export interface (\w+Props)\b.*\{\s*(\}?)\s*$/);
    if (!m) continue;
    const members = [];
    if (!m[2]) {
      for (i++; i < lines.length && !/^\}/.test(lines[i]); i++) {
        const mm = lines[i].match(/^ {2}(?:readonly )?("?[\w-]+"?)\??\s*:/);
        if (mm) members.push(mm[1].replace(/"/g, ""));
      }
    }
    out.push({ name: m[1], members });
  }
  return out;
}

const problems = [];
let checked = 0;
for (const dir of readdirSync(componentsDir, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  for (const file of readdirSync(join(componentsDir, dir.name))) {
    if (!file.endsWith(".tsx")) continue;
    // Hanya komponen yang diekspor lewat index.ts folder-nya (TimeView bersifat internal).
    const index = readFileSync(join(componentsDir, dir.name, "index.ts"), "utf8");
    const base = file.replace(/\.tsx$/, "");
    if (!new RegExp(`from ["']\\./${base}["']`).test(index)) continue;

    for (const iface of readInterfaces(readFileSync(join(componentsDir, dir.name, file), "utf8"))) {
      const comp = iface.name.replace(/Props$/, "");
      checked++;
      const docs = documented.get(comp);
      if (!docs) {
        problems.push(`${comp}: tidak ada di props-docs.ts`);
        continue;
      }
      const ignore = new Set(IGNORE[comp] ?? []);
      const missing = iface.members.filter((m) => !docs.has(m) && !ignore.has(m));
      if (missing.length) problems.push(`${comp}: props belum didokumentasikan -> ${missing.join(", ")}`);
    }
  }
}

if (problems.length) {
  console.error("props-docs.ts tidak sinkron dengan komponen:\n  - " + problems.join("\n  - "));
  process.exit(1);
}
console.log(`props-docs OK: ${checked} interface Props cocok dengan dokumentasi.`);
