import sanitizeHtml from "sanitize-html";
import type { Block } from "@/lib/content";

const SANITIZE: sanitizeHtml.IOptions = {
  allowedTags: ["a", "b", "strong", "i", "em", "small", "sup", "sub", "br"],
  allowedAttributes: {
    a: ["href", "target", "rel"],
  },
  allowedSchemes: ["http", "https"],
};

function clean(html: string): string {
  return sanitizeHtml(html, SANITIZE);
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

export function BlockRenderer({ block }: { block: Block }) {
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
    case "img":
      // Ciclo 1: texto apenas, sem mídia pesada. A imagem entra num ciclo
      // posterior; por enquanto mostramos só a legenda, sem quebrar o texto.
      return (
        <figure className="nb-card my-4 bg-[#E9E4D8] p-4 text-center">
          <p className="text-2xl" aria-hidden>
            🖼️
          </p>
          <figcaption className="mt-1 text-xs font-bold text-secondary">
            {block.caption || block.alt || "Imagem do detonado"}
          </figcaption>
          <p className="text-[11px] text-secondary">
            Imagem disponível em um próximo ciclo.
          </p>
        </figure>
      );
    case "trainer": {
      return (
        <figure className="nb-card my-4 bg-white p-4">
          <figcaption className="text-sm font-black">
            {block.trainerClass ? `${block.trainerClass} ` : ""}
            {block.name}
            {block.location ? (
              <span className="ml-2 text-xs font-bold text-secondary">
                · {block.location}
              </span>
            ) : null}
          </figcaption>
          {block.reward ? (
            <p className="mt-1 text-xs font-bold text-secondary">
              Recompensa: {block.reward}
            </p>
          ) : null}
          {/* Sem cards aninhados (Kole Jain): as linhas do time são separadas
              por divisórias, sem padding sobre padding dentro do card. */}
          <ul className="mt-3 divide-y-2 divide-black/10">
            {block.pokemon.map((pkmn) => (
              <li
                key={`${pkmn.name}-${pkmn.level}`}
                className="py-3 first:pt-1 last:pb-1"
              >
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
                  {pkmn.moves.map((m) => `${m.name} (${m.type})`).join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </figure>
      );
    }
    default:
      return null;
  }
}
