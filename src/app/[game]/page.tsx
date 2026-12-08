import Link from "next/link";
import { notFound } from "next/navigation";
import { catalog, gameBySlug, chapterCount, GAMES } from "@/lib/content";
import { ChapterList } from "@/components/ChapterList";

export function generateStaticParams() {
  return GAMES.filter((g) => g.readable).map((g) => ({ game: g.slug }));
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ game: string }>;
}) {
  const { game: slug } = await params;
  const game = gameBySlug(slug);
  if (!game || !game.readable) notFound();

  const chapters = catalog[slug] ?? [];

  return (
    <div>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center text-sm font-bold underline"
      >
        ← Todos os jogos
      </Link>
      <section
        className="nb-card mt-4 bg-white p-5"
        style={{ borderTopWidth: 6, borderTopColor: game.color }}
      >
        <h1
          className="font-black"
          style={{ fontSize: "var(--fs-display)" }}
        >
          {game.title}
        </h1>
        <p className="mt-1 text-sm font-bold text-secondary">
          {game.platform} · {game.generation} · {game.region} ·{" "}
          {chapterCount(slug)} capítulos
        </p>
        <p className="mt-2 text-sm leading-relaxed text-secondary">
          Detonado completo do Bulbapedia, com o texto formatado para leitura
          no celular.
        </p>
      </section>

      <h2
        className="mt-8 font-black"
        style={{ fontSize: "var(--fs-xl)" }}
      >
        Capítulos
      </h2>
      <div className="mt-4">
        <ChapterList slug={slug} chapters={chapters} />
      </div>
    </div>
  );
}
