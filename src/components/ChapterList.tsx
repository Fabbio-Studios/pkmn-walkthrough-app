"use client";

import { useState } from "react";
import Link from "next/link";
import type { CatalogChapter } from "@/lib/content";
import { ArrowRightIcon } from "@/components/icons";

// Divulgação progressiva (Kole Jain): mostrar o que o usuário precisa ver e
// revelar mais conforme necessário. "Mostrar mais" é preferível a rolar uma
// lista infinita: dá controle e permite alcançar o rodapé.
const PAGE_SIZE = 8;

export function ChapterList({
  slug,
  chapters,
}: {
  slug: string;
  chapters: CatalogChapter[];
}) {
  const [visible, setVisible] = useState(PAGE_SIZE);
  const shown = chapters.slice(0, visible);
  const remaining = chapters.length - visible;

  return (
    <div>
      <ol className="space-y-3">
        {shown.map((ch) => (
          <li key={ch.part}>
            <Link
              href={`/${slug}/${ch.part}`}
              className="nb-card nb-card-interactive block bg-white p-4"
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
                  <span className="mt-0.5 block text-sm text-secondary">
                    {ch.locations}
                  </span>
                </span>
                <span aria-hidden className="shrink-0">
                  <ArrowRightIcon className="h-5 w-5" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      {remaining > 0 ? (
        <button
          type="button"
          onClick={() => setVisible((v) => v + PAGE_SIZE)}
          className="nb-btn mt-4 w-full bg-white px-4 py-2 text-sm font-bold"
        >
          Mostrar mais {Math.min(PAGE_SIZE, remaining)} capítulos
        </button>
      ) : (
        <p className="mt-4 text-center text-xs font-bold text-secondary">
          Fim da lista — {chapters.length} capítulos no total.
        </p>
      )}
    </div>
  );
}
