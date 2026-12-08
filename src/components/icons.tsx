// Ícones da interface em SVG inline (sem arquivos, sem emoji): navegação,
// busca, favoritos, progresso, capítulos e marca. Traço simples, cor herdada.
type IconProps = { className?: string };

function base(props: IconProps, children: React.ReactNode) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function PokeballIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden
      role="img"
      aria-label="Pokébola"
    >
      <circle cx="12" cy="12" r="10" fill="#fff" stroke="#050304" strokeWidth="2" />
      <path d="M2 12h20" stroke="#050304" strokeWidth="2" />
      <path d="M12 2a10 10 0 0 1 10 10H2A10 10 0 0 1 12 2Z" fill="#E3350D" />
      <circle cx="12" cy="12" r="3.5" fill="#fff" stroke="#050304" strokeWidth="2" />
      <circle cx="12" cy="12" r="1.2" fill="#050304" />
    </svg>
  );
}

export function BookOpenIcon({ className }: IconProps) {
  return base(
    { className },
    <>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </>,
  );
}

export function ClockIcon({ className }: IconProps) {
  return base(
    { className },
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>,
  );
}

export function ArrowLeftIcon({ className }: IconProps) {
  return base(
    { className },
    <>
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </>,
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return base(
    { className },
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>,
  );
}

export function ImageIcon({ className }: IconProps) {
  return base(
    { className },
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
    </>,
  );
}

export function CheckIcon({ className }: IconProps) {
  return base(
    { className },
    <>
      <path d="M20 6 9 17l-5-5" />
    </>,
  );
}

export function MapPinIcon({ className }: IconProps) {
  return base(
    { className },
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>,
  );
}

export function SearchIcon({ className }: IconProps) {
  return base(
    { className },
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>,
  );
}

export function HeartIcon({ className }: IconProps) {
  return base(
    { className },
    <>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </>,
  );
}

export function ListIcon({ className }: IconProps) {
  return base(
    { className },
    <>
      <path d="M8 6h13" />
      <path d="M8 12h13" />
      <path d="M8 18h13" />
      <path d="M3 6h.01" />
      <path d="M3 12h.01" />
      <path d="M3 18h.01" />
    </>,
  );
}
