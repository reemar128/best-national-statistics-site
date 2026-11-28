// NusaStats hand-in: copies the site (app/) and its screenshots into the
// output directory, then writes the dossier the scorer reads.
//
// Run with Node 22 or later:
//   MAKEFUN_OUTPUT_DIR=/output node main.ts
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function requireDir(path: string, label: string): void {
  if (!existsSync(path) || !statSync(path).isDirectory()) {
    throw new Error(`NusaStats hand-in: missing ${label} directory at ${path}`);
  }
}

function listFiles(dir: string): string[] {
  const found: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) found.push(...listFiles(full));
    else found.push(full);
  }
  return found;
}

function handIn(): void {
  const appDir = join(repoRoot, "app");
  const shotsDir = join(repoRoot, "screenshots");
  requireDir(appDir, "app");
  requireDir(shotsDir, "screenshots");

  mkdirSync(outDir, { recursive: true });
  cpSync(appDir, join(outDir, "app"), { recursive: true });
  cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });

  const dossier = buildDossier(outDir, CAPS);
  writeFileSync(join(outDir, "dossier.json"), dossier);

  const appFiles = listFiles(join(outDir, "app")).length;
  const shotFiles = listFiles(join(outDir, "screenshots")).length;
  const dossierBytes = readFileSync(join(outDir, "dossier.json")).length;
  console.log(`NusaStats handed in: ${appFiles} app files, ${shotFiles} screenshots, dossier.json ${dossierBytes} bytes -> ${outDir}`);
}

handIn();
