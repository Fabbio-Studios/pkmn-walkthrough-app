import type { Metadata } from "next";
import "./globals.css";
import { PokeballIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Walkthroughs Pokémon",
  description:
    "Guias dos jogos principais de Pokémon (GBA, Nintendo DS e Nintendo 3DS), com os detonados do Bulbapedia formatados para o celular.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen">
        <header className="border-b-2 border-black bg-[#F7F4EE]">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-2">
            <a
              href="/"
              className="inline-flex min-h-11 items-center gap-2 text-lg font-black tracking-tight"
            >
              <PokeballIcon className="h-7 w-7" />
              WALKTHROUGHS <span className="text-[#E3350D]">POKÉMON</span>
            </a>
            <span className="nb-chip bg-white px-2 py-0.5 text-xs font-bold">
              12 jogos · 301 capítulos
            </span>
          </div>
        </header>
        {/* 32 px entre a seção do conteúdo e o rodapé; 32 px de respiro. */}
        <main className="mx-auto max-w-3xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-3xl px-4 pb-8 text-center text-xs text-secondary">
          Conteúdo dos detonados: Bulbapedia (Appendix). Dados embutidos no
          app — sem busca ao vivo na hora da leitura.
        </footer>
      </body>
    </html>
  );
}
