"use client";

/**
 * Radial progress. Used on the client profile and, at a larger size, as the
 * headline figure on the client progress sheet.
 *
 * Pure SVG with a CSS transition — no GSAP needed, and it exports cleanly to
 * PNG via html-to-image.
 */
export default function ProgressRing({
  percent,
  size = 96,
  stroke = 8,
  label,
  sublabel,
  tone = "lime",
}: {
  percent: number;
  size?: number;
  stroke?: number;
  label?: string;
  sublabel?: string;
  tone?: "lime" | "ink";
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const track = tone === "lime" ? "rgba(237,237,230,0.12)" : "rgba(20,21,15,0.12)";
  const bar = tone === "lime" ? "#c9f73a" : "#14150f";

  return (
    <div
      className="relative inline-grid place-items-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={track}
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={bar}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 700ms cubic-bezier(0.2,0.8,0.2,1)" }}
        />
      </svg>

      <div className="absolute inset-0 grid place-content-center text-center">
        <span
          className={`font-display font-bold leading-none ${
            tone === "lime" ? "text-mist" : "text-coal"
          }`}
          style={{ fontSize: size * 0.26 }}
        >
          {label ?? `${clamped}%`}
        </span>
        {sublabel ? (
          <span
            className={`font-label mt-1 uppercase tracking-[0.14em] ${
              tone === "lime" ? "text-muted" : "text-coal/55"
            }`}
            style={{ fontSize: Math.max(8, size * 0.095) }}
          >
            {sublabel}
          </span>
        ) : null}
      </div>
    </div>
  );
}
