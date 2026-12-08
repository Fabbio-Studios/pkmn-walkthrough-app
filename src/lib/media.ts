import manifestRaw from "../data/media/manifest.json";

// Mídia embutida: as chaves dos blocos de conteúdo (poke:<jogo>:<dex>,
// item:<slug>, img:<hash>) e as capas dos jogos (cover:<jogo>) resolvem para
// arquivos em public/media/, decodificados em build (prebuild) a partir dos
// shards base64 em src/data/media/. Chave ausente = imagem indisponível: o
// componente mostra o placeholder, nunca uma imagem quebrada.
const manifest = manifestRaw as Record<string, string>;

export function mediaSrc(key: string): string | undefined {
  const file = manifest[key];
  return file ? `/media/${file}` : undefined;
}

const COVERS: Record<string, string> = {
  "firered-leafgreen": "cover:firered",
  emerald: "cover:emerald",
  platinum: "cover:platinum",
};

export function coverSrc(slug: string): string | undefined {
  const key = COVERS[slug];
  return key ? mediaSrc(key) : undefined;
}
