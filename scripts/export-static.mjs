/**
 * Copia a entrega estática de site/ para public/.
 * A Vercel publica public/ depois do build. O GitHub Pages continua usando site/.
 */
import { copyFileSync, cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "site");
const out = join(root, "public");

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

cpSync(source, out, {
  recursive: true,
  filter: (src) => !src.endsWith("README.md"),
});

for (const file of ["robots.txt", "sitemap.xml"]) {
  const from = join(root, file);
  if (existsSync(from)) {
    copyFileSync(from, join(out, file));
  }
}

console.log("Static site exported → public/");
