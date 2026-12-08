import Link from "next/link";
import { GAMES, chapterCount, totalChapters } from "@/lib/content";
import { coverSrc } from "@/lib/media";
import { BookOpenIcon, ClockIcon } from "@/components/icons";

export default function Home() {
  return (
    <div>
      {/* Uma tela, uma função: escolher o jogo. */}
      <section className="nb-card bg-white p-5">
        <h1
          className="font-black"
          style={{ fontSize: "var(--fs-display)" }}
        >
          Todos os detonados principais, no bolso.
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-secondary">
          Escolha o jogo e leia o detonado completo, capítulo por capítulo, com
          o texto formatado para o celular. A leitura de capítulos está
          disponível para{" "}
          <strong className="text-black">
            FireRed &amp; LeafGreen, Emerald e Platinum
          </strong>
          ; os outros jogos entram nos próximos ciclos.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="nb-chip bg-[#6BFD3C] px-3 py-1 text-xs font-bold">
            {GAMES.length} jogos
          </span>
          <span className="nb-chip bg-[#65E4FF] px-3 py-1 text-xs font-bold">
            {totalChapters()} capítulos
          </span>
          <span className="nb-chip bg-[#EF81EF] px-3 py-1 text-xs font-bold">
            Sem busca ao vivo
          </span>
        </div>
      </section>

      <h2
        className="mt-8 font-black"
        style={{ fontSize: "var(--fs-xl)" }}
      >
        Jogos
      </h2>
      {/* Uma direção por seção no mobile: grade de uma coluna. */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {GAMES.map((game) => {
          const count = chapterCount(game.slug);
          const cover = coverSrc(game.slug);
          const card = (
            <article
              className="nb-card nb-card-interactive overflow-hidden bg-white"
              style={{ borderTopWidth: 6, borderTopColor: game.color }}
            >
              {cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={cover}
                  alt={`Capa de ${game.title}`}
                  loading="lazy"
                  className="h-28 w-full border-b-2 border-black object-cover object-top"
                />
              ) : null}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3
                    className="font-black leading-snug"
                    style={{ fontSize: "var(--fs-lg)" }}
                  >
                    {game.title}
                  </h3>
                  <span
                    className="nb-chip shrink-0 px-2 py-0.5 text-xs font-bold text-white"
                    style={{ background: game.color }}
                  >
                    {count} capítulos
                  </span>
                </div>
                <p className="mt-2 text-xs font-bold text-secondary">
                  {game.platform} · {game.generation} · {game.region}
                </p>
                {game.readable ? (
                  <span className="nb-btn mt-4 gap-1.5 bg-black px-4 py-2 text-sm font-bold text-white">
                    <BookOpenIcon className="h-4 w-4" />
                    Ler o detonado
                  </span>
                ) : (
                  <span
                    aria-disabled="true"
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-dashed border-neutral-400 px-4 py-2 text-sm font-bold text-neutral-500"
                  >
                    <ClockIcon className="h-4 w-4" />
                    Em breve
                  </span>
                )}
              </div>
            </article>
          );
          return game.readable ? (
            <Link key={game.slug} href={`/${game.slug}`} className="block">
              {card}
            </Link>
          ) : (
            <div key={game.slug}>{card}</div>
          );
        })}
      </div>
    </div>
  );
}
