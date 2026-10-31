"use client";

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Shared atoms for the dashboard. Deliberately small and unopinionated —
 * layout decisions live in the screens, not in here.
 *
 * Surfaces step up through the ink scale (ink → ink-2 → ink-3) so nested
 * cards stay readable without extra borders.
 */

export type Tone = "lime" | "teal" | "amber" | "red" | "muted";

const TONE_PILL: Record<Tone, string> = {
  lime: "bg-lime/12 text-lime border-lime/25",
  teal: "bg-teal/12 text-teal border-teal/25",
  amber: "bg-amber-400/12 text-amber-300 border-amber-400/25",
  red: "bg-red-500/12 text-red-300 border-red-500/25",
  muted: "bg-white/5 text-muted border-line",
};

const TONE_DOT: Record<Tone, string> = {
  lime: "bg-lime",
  teal: "bg-teal",
  amber: "bg-amber-400",
  red: "bg-red-400",
  muted: "bg-muted",
};

/* ── Surfaces ──────────────────────────────────────────────────── */

export function Card({
  children,
  className = "",
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <div
      className={`rounded-3xl border border-line bg-ink-2/60 ${
        padded ? "p-5 sm:p-6" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** Small uppercase caption. Space Grotesk, wide tracking. */
export function Label({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`font-label text-[11px] uppercase tracking-[0.18em] text-muted ${className}`}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  title,
  action,
  hint,
}: {
  title: string;
  hint?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="font-display text-xl font-bold tracking-tight text-mist sm:text-2xl">
          {title}
        </h2>
        {hint ? <p className="mt-1 text-sm text-muted">{hint}</p> : null}
      </div>
      {action}
    </div>
  );
}

/* ── Status ────────────────────────────────────────────────────── */

export function Pill({
  children,
  tone = "muted",
  dot = false,
}: {
  children: ReactNode;
  tone?: Tone;
  dot?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-label text-[11px] tracking-wide ${TONE_PILL[tone]}`}
    >
      {dot ? (
        <span className={`size-1.5 rounded-full ${TONE_DOT[tone]}`} />
      ) : null}
      {children}
    </span>
  );
}

/* ── Buttons ───────────────────────────────────────────────────── */

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "subtle" | "danger";
  size?: "sm" | "md";
  icon?: LucideIcon;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
};

const VARIANTS = {
  primary:
    "bg-lime text-coal font-semibold hover:bg-lime-deep disabled:hover:bg-lime",
  ghost: "border border-line text-mist hover:bg-white/5",
  subtle: "bg-white/5 text-mist hover:bg-white/10",
  danger: "border border-red-500/30 text-red-300 hover:bg-red-500/10",
} as const;

export function Button({
  children,
  onClick,
  variant = "subtle",
  size = "md",
  icon: Icon,
  type = "button",
  disabled = false,
  className = "",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime disabled:cursor-not-allowed disabled:opacity-50 ${
        size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm"
      } ${VARIANTS[variant]} ${className}`}
    >
      {Icon ? <Icon className={size === "sm" ? "size-3.5" : "size-4"} /> : null}
      {children}
    </button>
  );
}

/* ── Segmented toggle (6M / 12M, by client / by service) ───────── */

export function ViewToggle<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div
      role="tablist"
      className="inline-flex rounded-full border border-line bg-ink p-1"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`rounded-full px-3 py-1.5 font-label text-[11px] uppercase tracking-[0.12em] transition-colors ${
              active
                ? "bg-lime text-coal"
                : "text-muted hover:text-mist"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* ── Empty state ───────────────────────────────────────────────── */

/**
 * Carries real weight here: the dashboard opens with nothing in it, by
 * instruction. An empty screen should say what to add and hand over the
 * button — never show a fake figure.
 */
export function EmptyState({
  icon: Icon,
  title,
  body,
  action,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-line px-6 py-14 text-center">
      <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-lime/10">
        <Icon className="size-5 text-lime" />
      </div>
      <h3 className="font-display text-lg font-bold text-mist">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted">
        {body}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

/* ── Form atoms ────────────────────────────────────────────────── */

const FIELD_BASE =
  "w-full rounded-xl border border-line bg-ink px-3.5 py-2.5 text-sm text-mist placeholder:text-muted/60 focus:border-lime/50 focus:outline-none";

export function Field({
  label,
  children,
  hint,
  className = "",
}: {
  label: string;
  children: ReactNode;
  hint?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <Label className="mb-1.5 block">{label}</Label>
      {children}
      {hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
    </label>
  );
}

export function Input({
  value,
  onChange,
  placeholder,
  type = "text",
  min,
  step,
  required = false,
}: {
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  min?: number;
  step?: string;
  required?: boolean;
}) {
  return (
    <input
      type={type}
      value={value}
      min={min}
      step={step}
      required={required}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={FIELD_BASE}
    />
  );
}

export function Select<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as T)}
      className={FIELD_BASE}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value} className="bg-ink">
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function TextArea({
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      rows={rows}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`${FIELD_BASE} resize-y`}
    />
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center gap-3 text-left"
    >
      <span
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
          checked ? "bg-lime" : "bg-white/15"
        }`}
      >
        <span
          className={`absolute size-3.5 rounded-full bg-ink transition-transform ${
            checked ? "translate-x-[1.1rem]" : "translate-x-[0.18rem]"
          }`}
        />
      </span>
      <span>
        <span className="block text-sm text-mist">{label}</span>
        {hint ? <span className="block text-xs text-muted">{hint}</span> : null}
      </span>
    </button>
  );
}
