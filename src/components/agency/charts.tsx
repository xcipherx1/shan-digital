"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CHART_COLOURS } from "@/lib/agency/constants";
import { money, moneyShort } from "@/lib/agency/format";

/**
 * Chart wrappers. Every chart in the dashboard goes through one of these so
 * axes, grid, tooltip and palette stay identical across screens.
 *
 * Colours come from the brand tokens; the grid is deliberately faint so the
 * bars carry the emphasis.
 */

const AXIS = { fill: "#9da3b4", fontSize: 11 } as const;
const GRID = "rgba(237,237,230,0.07)";

type TooltipDatum = {
  name?: string;
  value?: number | string;
  color?: string;
  dataKey?: string | number;
};

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipDatum[];
  label?: string | number;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-line bg-ink-3/95 px-3 py-2.5 shadow-2xl backdrop-blur">
      {label ? (
        <p className="font-label mb-1.5 text-[10px] uppercase tracking-[0.16em] text-muted">
          {label}
        </p>
      ) : null}
      {payload.map((entry, i) => (
        <p
          key={`${entry.dataKey ?? i}`}
          className="flex items-center gap-2 text-xs text-mist"
        >
          <span
            className="size-2 shrink-0 rounded-full"
            style={{ background: entry.color }}
          />
          <span className="text-muted">{entry.name}</span>
          <span className="ml-auto font-semibold">
            {money(Number(entry.value ?? 0))}
          </span>
        </p>
      ))}
    </div>
  );
}

/** Agency revenue by month. */
export function MonthlyBars({
  data,
  height = 260,
}: {
  data: { label: string; total: number }[];
  height?: number;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 4, left: -16, bottom: 0 }}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey="label" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis
          tick={AXIS}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v: number) => moneyShort(v)}
          width={56}
        />
        <Tooltip
          content={<ChartTooltip />}
          cursor={{ fill: "rgba(237,237,230,0.04)" }}
        />
        <Bar
          dataKey="total"
          name="Received"
          fill={CHART_COLOURS[0]}
          radius={[6, 6, 0, 0]}
          maxBarSize={44}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

/**
 * Personal income against outgoings, with the net as a line.
 *
 * Kept visually distinct from the agency chart — different shape, different
 * colours — because the two must never be mistaken for one another.
 */
export function IncomeVsOutgoings({
  data,
  height = 280,
}: {
  data: { label: string; income: number; outgoings: number; net: number }[];
  height?: number;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart
        data={data}
        margin={{ top: 8, right: 4, left: -16, bottom: 0 }}
      >
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey="label" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis
          tick={AXIS}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v: number) => moneyShort(v)}
          width={56}
        />
        <Tooltip
          content={<ChartTooltip />}
          cursor={{ fill: "rgba(237,237,230,0.04)" }}
        />
        <Bar
          dataKey="income"
          name="Income"
          fill={CHART_COLOURS[1]}
          radius={[5, 5, 0, 0]}
          maxBarSize={22}
        />
        <Bar
          dataKey="outgoings"
          name="Outgoings"
          fill="#f472b6"
          radius={[5, 5, 0, 0]}
          maxBarSize={22}
        />
        <Line
          type="monotone"
          dataKey="net"
          name="Net"
          stroke={CHART_COLOURS[0]}
          strokeWidth={2}
          dot={false}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

/** Horizontal breakdown — by client, by service, or by personal category. */
export function BreakdownBars({
  data,
  height = 260,
}: {
  data: { name: string; total: number }[];
  height?: number;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 16, left: 4, bottom: 4 }}
      >
        <CartesianGrid stroke={GRID} horizontal={false} />
        <XAxis
          type="number"
          tick={AXIS}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v: number) => moneyShort(v)}
        />
        <YAxis
          type="category"
          dataKey="name"
          tick={AXIS}
          axisLine={false}
          tickLine={false}
          width={110}
        />
        <Tooltip
          content={<ChartTooltip />}
          cursor={{ fill: "rgba(237,237,230,0.04)" }}
        />
        <Bar dataKey="total" name="Received" radius={[0, 6, 6, 0]} maxBarSize={28}>
          {data.map((entry, i) => (
            <Cell
              key={entry.name}
              fill={CHART_COLOURS[i % CHART_COLOURS.length]}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
