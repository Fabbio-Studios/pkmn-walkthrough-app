import Link from "next/link";
import { notFound } from "next/navigation";
import {
  catalog,
  chapterCount,
  chapterSourceUrl,
  gameBySlug,
  getChapter,
  GAMES,
} from "@/lib/content";
import { BlockRenderer } from "@/components/BlockRenderer";

export function generateStaticParams() {
  return GAMES.filter((g) => g.readable).flatMap((g) =>
    (catalog[g.slug] ?? []).map((ch) => ({
      game: g.slug,
      part: String(ch.part),
    })),
  );
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ game: string; part: string }>;
}) {
  const { game: slug, part: partRaw } = await params;
  const part = Number(partRaw);
  const game = gameBySlug(slug);
  if (!game || !game.readable || !Number.isInteger(part)) notFound();

  const chapter = getChapter(slug, part);
  const chapters = catalog[slug] ?? [];
  const meta = chapters.find((c) => c.part === part);
  if (!chapter || !meta) notFound();

  const total = chapterCount(slug);
  const prev = part > 1 ? part - 1 : null;
  const next = part < total ? part + 1 : null;

  return (
    <div>
      <Link
        href={`/${slug}`}
        className="inline-flex min-h-11 items-center text-sm font-bold underline"
      >
        ← {game.shortTitle} · todos os capítulos
      </Link>

      <header
        className="nb-card mt-4 bg-white p-5"
        style={{ borderTopWidth: 6, borderTopColor: game.color }}
      >
        <p className="text-xs font-black uppercase tracking-wide text-secondary">
          Parte {part} de {total}
          {meta.postGame ? " · Pós-jogo" : ""}
        </p>
        <h1
          className="mt-1 font-black"
          style={{ fontSize: "var(--fs-xl)" }}
        >
          {meta.locations}
        </h1>
        <p className="mt-1 text-xs text-secondary">
          Fonte:{" "}
          <a
            href={chapterSourceUrl(game, part)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline"
          >
            Bulbapedia
          </a>
        </p>
      </header>

      <article className="chapter-body mt-8">
        {chapter.sections.map((section, i) => (
          <section key={`${section.title}-${i}`} className="mb-8">
            <h2
              className="mb-3 border-b-2 border-black pb-1 font-black"
              style={{ fontSize: "var(--fs-xl)" }}
            >
              {section.title}
            </h2>
            {section.blocks.map((block, j) => (
              <BlockRenderer key={j} block={block} />
            ))}
          </section>
        ))}
      </article>

      {/* Uma função por tela: só navegar entre capítulos. */}
      <nav className="mt-8 flex items-center justify-between gap-3">
        {prev ? (
          <Link
            href={`/${slug}/${prev}`}
            className="nb-btn bg-white px-4 py-2 text-sm font-bold"
          >
            ← Parte {prev}
          </Link>
        ) : (
          <span className="nb-btn px-4 py-2 text-sm font-bold" aria-disabled="true">
            ← Parte anterior
          </span>
        )}
        {next ? (
          <Link
            href={`/${slug}/${next}`}
            className="nb-btn bg-black px-4 py-2 text-sm font-bold text-white"
          >
            Parte {next} →
          </Link>
        ) : (
          <Link
            href={`/${slug}`}
            className="nb-btn bg-black px-4 py-2 text-sm font-bold text-white"
          >
            Fim do detonado
          </Link>
        )}
      </nav>
    </div>
  );
}
