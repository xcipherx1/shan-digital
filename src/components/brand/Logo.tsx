import { site } from "@/config/site";

type Props = {
  /** mark = square only · lockup = mark + wordmark · wordmark = text only */
  variant?: "mark" | "lockup" | "wordmark";
  /** Pixel height of the mark. Wordmark scales with it. */
  size?: number;
  /** Light surfaces (the client progress sheet) need the dark wordmark. */
  tone?: "onDark" | "onLight";
  className?: string;
};

/**
 * Brand lockup. Drawn as inline SVG + live text rather than an <img> so it
 * stays crisp at any size and — importantly — survives html-to-image when the
 * client progress sheet is exported to PNG. External images frequently fail
 * that export; inline markup never does.
 */
export default function Logo({
  variant = "lockup",
  size = 36,
  tone = "onDark",
  className = "",
}: Props) {
  const wordColour = tone === "onDark" ? "text-mist" : "text-coal";
  const subColour = tone === "onDark" ? "text-muted" : "text-coal/55";

  const mark = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={variant === "mark" ? site.name : undefined}
      aria-hidden={variant !== "mark"}
      className="shrink-0"
    >
      <rect width="64" height="64" rx="15" fill="#0a0b10" />
      <path
        d="M38 23C38 18.5 33.5 16 27 16C20.5 16 16 18.5 16 23C16 28 21 29.5 27 30.5C33 31.5 38 33 38 38C38 42.5 33.5 45 27 45C20.5 45 16 42.5 16 38"
        stroke="#edede6"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="49" cy="40" r="6.5" fill="#c9f73a" />
    </svg>
  );

  if (variant === "mark") return <div className={className}>{mark}</div>;

  const wordmark = (
    <span className="leading-none">
      <span
        className={`font-display font-extrabold tracking-tight ${wordColour}`}
        style={{ fontSize: size * 0.56 }}
      >
        {site.shortName}
        <span className="text-lime">.</span>
      </span>
      <span
        className={`font-label mt-1 block uppercase tracking-[0.2em] ${subColour}`}
        style={{ fontSize: Math.max(7, size * 0.2) }}
      >
        Digital Marketing
      </span>
    </span>
  );

  if (variant === "wordmark") {
    return (
      <div className={className} aria-label={site.name} role="img">
        {wordmark}
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-3 ${className}`}
      role="img"
      aria-label={site.name}
    >
      {mark}
      {wordmark}
    </div>
  );
}
