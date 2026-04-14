"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { MonthlyRevenue } from "@/lib/mock-reports";

function fmt(v: number) {
  if (Math.abs(v) >= 1000000) return `R$ ${(v / 1000000).toFixed(1)}M`;
  if (Math.abs(v) >= 1000) return `R$ ${(v / 1000).toFixed(0)}k`;
  return `R$ ${v}`;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#1F1F1E", border: "1px solid rgba(248,248,246,0.12)", borderRadius: "8px", padding: "10px 14px" }}>
      <p className="text-[11px] font-semibold text-muted-foreground mb-2">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} className="text-[12px] font-medium" style={{ color: p.color }}>
          {p.name}: {fmt(p.value)}
        </p>
      ))}
    </div>
  );
};

interface RevenueChartProps {
  data: MonthlyRevenue[];
}

export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <div
      className="p-5"
      style={{ background: "#2C2C2A", border: "1px solid rgba(248,248,246,0.08)", borderRadius: "10px" }}
    >
      <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground/70 mb-4" style={{ letterSpacing: "0.14em" }}>
        Evolução do Faturamento
      </p>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="gradFaturamento" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#D97757" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#D97757" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradDespesas" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#9A9A95" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#9A9A95" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(248,248,246,0.05)" />
          <XAxis
            dataKey="mes"
            tick={{ fill: "#9A9A95", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={fmt}
            tick={{ fill: "#9A9A95", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={60}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: 11, color: "#9A9A95", paddingTop: 12 }}
            formatter={(value) => value === "faturamento" ? "Faturamento" : value === "despesas" ? "Despesas" : "Resultado"}
          />
          <Area type="monotone" dataKey="faturamento" name="faturamento" stroke="#D97757" strokeWidth={2} fill="url(#gradFaturamento)" dot={false} />
          <Area type="monotone" dataKey="despesas" name="despesas" stroke="#9A9A95" strokeWidth={1.5} fill="url(#gradDespesas)" dot={false} strokeDasharray="4 3" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
