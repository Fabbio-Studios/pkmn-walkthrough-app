#!/usr/bin/env node
// Decodifica os shards de mídia (base64) em arquivos reais em public/media/.
// Os shards vivem em src/data/media/shard-*.json (texto, versionado); os
// arquivos decodificados são derivados e NÃO vão para o repositório
// (ver .gitignore). Roda automaticamente antes do build via "prebuild".
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const shardsDir = path.join(root, "src", "data", "media");
const outDir = path.join(root, "public", "media");

const files = (await readdir(shardsDir)).filter(
  (f) => f.startsWith("shard-") && f.endsWith(".json"),
);

await mkdir(outDir, { recursive: true });

let total = 0;
let bytes = 0;
for (const shard of files.sort()) {
  const data = JSON.parse(
    await readFile(path.join(shardsDir, shard), "utf-8"),
  );
  for (const [name, b64] of Object.entries(data)) {
    const buf = Buffer.from(b64, "base64");
    await writeFile(path.join(outDir, name), buf);
    total += 1;
    bytes += buf.length;
  }
}

console.log(
  `media: ${total} arquivos decodificados (${(bytes / 1048576).toFixed(1)} MB) em public/media/`,
);
