import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const contentFile = path.join(root, "src", "lib", "original-content.ts");
const manifestDir = path.join(root, "src", "assets", "original");
const outDir = path.join(root, "public", "images", "original");
fs.mkdirSync(outDir, { recursive: true });

const src = fs.readFileSync(contentFile, "utf8");

// mediaN -> manifest file name
const imports = {};
for (const m of src.matchAll(/import (media\d+) from "@\/assets\/original\/([^"]+)"/g)) {
  imports[m[1]] = m[2];
}

// original URL -> mediaN
const pairs = [];
for (const m of src.matchAll(/"(https?:\/\/[^"]+)"\s*:\s*(media\d+)\.url/g)) {
  pairs.push({ url: m[1], media: m[2] });
}

console.log(`Found ${Object.keys(imports).length} manifests, ${pairs.length} URL mappings`);

const done = new Set();
const failed = [];

for (const { url, media } of pairs) {
  const manifestName = imports[media];
  if (!manifestName || done.has(manifestName)) continue;

  const base = manifestName.replace(/\.asset\.json$/, "");
  const dest = path.join(outDir, base);

  try {
    if (!fs.existsSync(dest)) {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
    }
    const manifestPath = path.join(manifestDir, manifestName);
    const json = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    json.url = `/images/original/${base}`;
    fs.writeFileSync(manifestPath, JSON.stringify(json, null, 2));
    done.add(manifestName);
    console.log("OK  ", base);
  } catch (e) {
    failed.push({ url, error: e.message });
    console.log("FAIL", url, e.message);
  }
}

const unmapped = Object.values(imports).filter((n) => !done.has(n));
console.log(`\nDone: ${done.size}. Failed: ${failed.length}. Not downloaded: ${unmapped.length}`);
if (unmapped.length) console.log("Not downloaded:\n" + unmapped.join("\n"));