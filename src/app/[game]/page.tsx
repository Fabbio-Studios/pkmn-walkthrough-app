import Link from "next/link";
import { notFound } from "next/navigation";
import { catalog, gameBySlug, chapterCount } from "@/lib/content";

export function generateStaticParams() {
  return [{ game: "firered-leafgreen" }];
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
      <Link href="/" className="text-sm font-bold underline">
        ← Todos os jogos
      </Link>
      <section
        className="nb-card mt-3 bg-white p-5"
        style={{ borderTopWidth: 6, borderTopColor: game.color }}
      >
        <h1 className="text-2xl font-black leading-tight">{game.title}</h1>
        <p className="mt-1 text-sm font-bold text-neutral-600">
          {game.platform} · {game.generation} · {game.region} ·{" "}
          {chapterCount(slug)} capítulos
        </p>
        <p className="mt-2 text-sm leading-relaxed text-neutral-700">
          Detonado completo do Bulbapedia, com o texto formatado para leitura
          no celular.
        </p>
      </section>

      <h2 className="mt-6 text-lg font-black">Capítulos</h2>
      <ol className="mt-3 space-y-2">
        {chapters.map((ch) => (
          <li key={ch.part}>
            <Link
              href={`/${slug}/${ch.part}`}
              className="nb-card block bg-white p-4 hover:bg-neutral-50"
            >
              <span className="flex items-center justify-between gap-3">
                <span>
                  <span className="text-sm font-black">
                    Parte {ch.part}
                    {ch.postGame ? (
                      <span className="ml-2 rounded-full border-2 border-black bg-[#EF81EF] px-2 py-0.5 text-[10px] font-black">
                        PÓS-JOGO
                      </span>
                    ) : null}
                  </span>
                  <span className="mt-0.5 block text-sm text-neutral-700">
                    {ch.locations}
                  </span>
                </span>
                <span aria-hidden className="text-lg font-black">
                  →
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
