import catalogRaw from "../data/catalog.json";
import fireredLeafgreenRaw from "../data/firered-leafgreen.json";
import emeraldRaw from "../data/emerald.json";
import platinumRaw from "../data/platinum.json";

export type CatalogChapter = {
  part: number;
  locations: string;
  postGame: boolean;
};

export type Catalog = Record<string, CatalogChapter[]>;

export const catalog = catalogRaw as Catalog;

export type GameMeta = {
  slug: string;
  title: string;
  shortTitle: string;
  platform: string;
  generation: string;
  region: string;
  color: string;
  colorSoft: string;
  sourceUrl: string;
  readable: boolean;
};

// Metadata dos 12 jogos. Títulos, plataformas, gerações e regiões seguem os
// grupos principais da série (GBA, DS e 3DS); as contagens de capítulos vêm
// do catalog.json verificado. Cores dos 4 jogos do app anterior reaproveitadas.
export const GAMES: GameMeta[] = [
  {
    slug: "ruby-sapphire",
    title: "Pokémon Ruby and Sapphire",
    shortTitle: "Ruby & Sapphire",
    platform: "Game Boy Advance",
    generation: "Geração III",
    region: "Hoenn",
    color: "#CD2236",
    colorSoft: "#F9E4E6",
    sourceUrl:
      "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Ruby_and_Sapphire",
    readable: false,
  },
  {
    slug: "emerald",
    title: "Pokémon Emerald",
    shortTitle: "Emerald",
    platform: "Game Boy Advance",
    generation: "Geração III",
    region: "Hoenn",
    color: "#00A651",
    colorSoft: "#D9F5E3",
    sourceUrl:
      "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Emerald",
    readable: true,
  },
  {
    slug: "firered-leafgreen",
    title: "Pokémon FireRed & LeafGreen",
    shortTitle: "FireRed & LeafGreen",
    platform: "Game Boy Advance",
    generation: "Geração III",
    region: "Kanto",
    color: "#E3350D",
    colorSoft: "#FFE3D9",
    sourceUrl:
      "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_FireRed_and_LeafGreen",
    readable: true,
  },
  {
    slug: "diamond-pearl",
    title: "Pokémon Diamond and Pearl",
    shortTitle: "Diamond & Pearl",
    platform: "Nintendo DS",
    generation: "Geração IV",
    region: "Sinnoh",
    color: "#5B7EC4",
    colorSoft: "#E2EAF9",
    sourceUrl:
      "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Diamond_and_Pearl",
    readable: false,
  },
  {
    slug: "platinum",
    title: "Pokémon Platinum",
    shortTitle: "Platinum",
    platform: "Nintendo DS",
    generation: "Geração IV",
    region: "Sinnoh",
    color: "#7A739E",
    colorSoft: "#E7E4F2",
    sourceUrl:
      "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Platinum",
    readable: true,
  },
  {
    slug: "heartgold-soulsilver",
    title: "Pokémon HeartGold and SoulSilver",
    shortTitle: "HeartGold & SoulSilver",
    platform: "Nintendo DS",
    generation: "Geração IV",
    region: "Johto",
    color: "#C9A227",
    colorSoft: "#FBF3D5",
    sourceUrl:
      "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_HeartGold_and_SoulSilver",
    readable: false,
  },
  {
    slug: "black-white",
    title: "Pokémon Black and White",
    shortTitle: "Black & White",
    platform: "Nintendo DS",
    generation: "Geração V",
    region: "Unova",
    color: "#4A4A4A",
    colorSoft: "#E8E8E8",
    sourceUrl:
      "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Black_and_White",
    readable: false,
  },
  {
    slug: "black2-white2",
    title: "Pokémon Black 2 and White 2",
    shortTitle: "Black 2 & White 2",
    platform: "Nintendo DS",
    generation: "Geração V",
    region: "Unova",
    color: "#2E6DB4",
    colorSoft: "#DFEAF7",
    sourceUrl:
      "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Black_2_and_White_2",
    readable: false,
  },
  {
    slug: "x-y",
    title: "Pokémon X and Y",
    shortTitle: "X & Y",
    platform: "Nintendo 3DS",
    generation: "Geração VI",
    region: "Kalos",
    color: "#3B82C4",
    colorSoft: "#DDEAF8",
    sourceUrl:
      "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_X_and_Y",
    readable: false,
  },
  {
    slug: "omega-ruby-alpha-sapphire",
    title: "Pokémon Omega Ruby and Alpha Sapphire",
    shortTitle: "Omega Ruby & Alpha Sapphire",
    platform: "Nintendo 3DS",
    generation: "Geração VI",
    region: "Hoenn",
    color: "#E4572E",
    colorSoft: "#FDE8DF",
    sourceUrl:
      "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Omega_Ruby_and_Alpha_Sapphire",
    readable: false,
  },
  {
    slug: "sun-moon",
    title: "Pokémon Sun and Moon",
    shortTitle: "Sun & Moon",
    platform: "Nintendo 3DS",
    generation: "Geração VII",
    region: "Alola",
    color: "#F59E0B",
    colorSoft: "#FEF3C7",
    sourceUrl:
      "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Sun_and_Moon",
    readable: false,
  },
  {
    slug: "ultra-sun-ultra-moon",
    title: "Pokémon Ultra Sun and Ultra Moon",
    shortTitle: "Ultra Sun & Ultra Moon",
    platform: "Nintendo 3DS",
    generation: "Geração VII",
    region: "Alola",
    color: "#7C3AED",
    colorSoft: "#EDE9FE",
    sourceUrl:
      "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Ultra_Sun_and_Ultra_Moon",
    readable: false,
  },
];

export function gameBySlug(slug: string): GameMeta | undefined {
  return GAMES.find((g) => g.slug === slug);
}

export function chapterCount(slug: string): number {
  return catalog[slug]?.length ?? 0;
}

export function totalChapters(): number {
  return GAMES.reduce((sum, g) => sum + chapterCount(g.slug), 0);
}

export type Block =
  | { t: "p"; html: string }
  | { t: "h"; text: string }
  | { t: "list"; items: string[]; ordered: boolean }
  | {
      t: "table";
      caption?: string;
      head?: { html: string; colspan?: number; rowspan?: number }[];
      rows: { html: string; colspan?: number; rowspan?: number }[][];
    }
  | { t: "img"; key: string; alt: string; caption?: string }
  | {
      t: "trainer";
      name: string;
      trainerClass?: string;
      location?: string;
      game?: string;
      reward?: string;
      caption?: string;
      spriteKey?: string;
      pokemon: {
        name: string;
        level: string;
        types: string[];
        moves: { name: string; type: string }[];
        dex?: number;
        gender?: string;
        ability?: string;
        heldItem?: string;
      }[];
    };

export type Section = { title: string; blocks: Block[] };

export type Chapter = { sections: Section[] };

type GameChapterData = Record<string, Chapter>;

const gameData: Record<string, GameChapterData> = {
  "firered-leafgreen": fireredLeafgreenRaw as GameChapterData,
  emerald: emeraldRaw as GameChapterData,
  platinum: platinumRaw as GameChapterData,
};

export function getChapter(slug: string, part: number): Chapter | null {
  return gameData[slug]?.[String(part)] ?? null;
}

export function chapterSourceUrl(game: GameMeta, part: number): string {
  return `${game.sourceUrl}/Part_${part}`;
}
