import sanitizeHtml from "sanitize-html";
import type { Block } from "@/lib/content";
import { mediaSrc } from "@/lib/media";
import {
  ImageIcon,
  MapPinIcon,
} from "@/components/icons";

// Mídia embutida: os blocos de conteúdo referenciam imagens por chave
// (poke:<jogo>:<dex>, item:<slug>, img:<hash>); os bytes viajam no app.
// Imagens inline dentro do HTML das tabelas/listas chegam como
// <img data-k="chave"> e são resolvidas aqui — chave ausente some, nunca
// vira imagem quebrada.
function resolveMedia(html: string): string {
  return html.replace(/<img\b[^>]*>/g, (tag) => {
    const key = /data-k="([^"]+)"/.exec(tag)?.[1];
    if (!key) return "";
    const src = mediaSrc(key);
    if (!src) return "";
    const alt = /alt="([^"]*)"/.exec(tag)?.[1] ?? "";
    return `<img src="${src}" alt="${alt}" loading="lazy" class="wt-inline-img">`;
  });
}

const SANITIZE: sanitizeHtml.IOptions = {
  allowedTags: ["a", "b", "strong", "i", "em", "small", "sup", "sub", "br", "img"],
  allowedAttributes: {
    a: ["href", "target", "rel"],
    img: ["src", "alt", "loading", "class"],
  },
  allowedSchemes: ["http", "https"],
};

function clean(html: string): string {
  return sanitizeHtml(resolveMedia(html), SANITIZE);
}

function Cell({
  cell,
  header,
}: {
  cell: { html: string; colspan?: number; rowspan?: number };
  header?: boolean;
}) {
  const Tag = header ? "th" : "td";
  return (
    <Tag
      colSpan={cell.colspan}
      rowSpan={cell.rowspan}
      dangerouslySetInnerHTML={{ __html: clean(cell.html) }}
    />
  );
}

export function BlockRenderer({
  block,
  gameSlug,
}: {
  block: Block;
  gameSlug?: string;
}) {
  switch (block.t) {
    case "p":
      return (
        <p
          className="mb-3 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: clean(block.html) }}
        />
      );
    case "h":
      return <h3 className="mb-2 mt-5 text-lg font-black">{block.text}</h3>;
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag
          className={`mb-3 space-y-1 pl-5 ${
            block.ordered ? "list-decimal" : "list-disc"
          }`}
        >
          {block.items.map((item, i) => (
            <li
              key={i}
              dangerouslySetInnerHTML={{ __html: clean(item) }}
              className="leading-relaxed"
            />
          ))}
        </Tag>
      );
    }
    case "table":
      return (
        <figure className="my-4">
          {block.caption ? (
            <figcaption className="mb-1 text-xs font-black uppercase tracking-wide">
              {block.caption}
            </figcaption>
          ) : null}
          <table>
            {block.head ? (
              <thead>
                <tr>
                  {block.head.map((cell, j) => (
                    <Cell key={j} cell={cell} header />
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <Cell key={j} cell={cell} />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      );
    case "img": {
      const src = mediaSrc(block.key);
      if (!src) {
        return (
          <figure className="nb-card my-4 bg-[#E9E4D8] p-4 text-center">
            <p className="flex justify-center text-secondary" aria-hidden>
              <ImageIcon className="h-6 w-6" />
            </p>
            <figcaption className="mt-1 text-xs font-bold text-secondary">
              {block.caption || block.alt || "Imagem do detonado"}
            </figcaption>
            <p className="text-[11px] text-secondary">
              Imagem indisponível na fonte.
            </p>
          </figure>
        );
      }
      return (
        <figure className="nb-card my-4 overflow-hidden bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={block.alt || block.caption || "Imagem do detonado"}
            loading="lazy"
            className="w-full"
          />
          {block.caption ? (
            <figcaption className="border-t-2 border-black bg-[#E9E4D8] px-3 py-2 text-xs font-bold text-secondary">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    }
    case "trainer": {
      const portrait = block.spriteKey
        ? mediaSrc(block.spriteKey)
        : undefined;
      return (
        <figure className="nb-card my-4 bg-white p-4">
          <div className="flex items-start gap-3">
            {portrait ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={portrait}
                alt=""
                loading="lazy"
                className="h-16 w-16 shrink-0 border-2 border-black bg-[#E9E4D8] object-contain"
              />
            ) : (
              <span
                className="flex h-16 w-16 shrink-0 items-center justify-center border-2 border-black bg-[#E9E4D8] text-xl font-black"
                aria-hidden
              >
                {block.name.charAt(0)}
              </span>
            )}
            <div className="min-w-0">
              <figcaption className="text-sm font-black">
                {block.trainerClass ? `${block.trainerClass} ` : ""}
                {block.name}
              </figcaption>
              {block.location ? (
                <p className="mt-1 flex items-center gap-1 text-xs font-bold text-secondary">
                  <MapPinIcon className="h-3.5 w-3.5 shrink-0" />
                  {block.location}
                </p>
              ) : null}
              {block.reward ? (
                <p className="mt-1 text-xs font-bold text-secondary">
                  Recompensa: {block.reward}
                </p>
              ) : null}
            </div>
          </div>
          {/* Sem cards aninhados (Kole Jain): as linhas do time são separadas
              por divisórias, sem padding sobre padding dentro do card. */}
          <ul className="mt-3 divide-y-2 divide-black/10">
            {block.pokemon.map((pkmn) => {
              const sprite =
                gameSlug && pkmn.dex != null
                  ? mediaSrc(`poke:${gameSlug}:${pkmn.dex}`)
                  : undefined;
              return (
                <li
                  key={`${pkmn.name}-${pkmn.level}`}
                  className="flex items-start gap-3 py-3 first:pt-1 last:pb-1"
                >
                  {sprite ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={sprite}
                      alt=""
                      loading="lazy"
                      className="sprite h-12 w-12 shrink-0"
                    />
                  ) : (
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-black bg-[#E9E4D8] text-lg font-black"
                      aria-hidden
                    >
                      ?
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-black">
                      {pkmn.name}{" "}
                      <span className="text-xs font-bold text-secondary">
                        Nv. {pkmn.level}
                        {pkmn.gender ? ` ${pkmn.gender}` : ""}
                        {pkmn.ability ? ` · ${pkmn.ability}` : ""}
                        {pkmn.heldItem ? ` · segura ${pkmn.heldItem}` : ""}
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-secondary">
                      {pkmn.types.join(" / ")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed">
                      {pkmn.moves
                        .map((m) => `${m.name} (${m.type})`)
                        .join(" · ")}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </figure>
      );
    }
    default:
      return null;
  }
}
