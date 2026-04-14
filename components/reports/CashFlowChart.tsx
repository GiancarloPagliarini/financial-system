"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import type { CashFlowMonth } from "@/lib/mock-reports";

function fmt(v: number) {
  if (Math.abs(v) >= 1000000) return `R$ ${(v / 1000000).toFixed(1)}M`;
  if (Math.abs(v) >= 1000) return `R$ ${(v / 1000).toFixed(0)}k`;
  return `R$ ${v}`;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const entradas = payload.find((p: any) => p.dataKey === "entradas")?.value ?? 0;
  const saidas = payload.find((p: any) => p.dataKey === "saidas")?.value ?? 0;
  const saldo = entradas - saidas;
  return (
    <div style={{ background: "#1F1F1E", border: "1px solid rgba(248,248,246,0.12)", borderRadius: "8px", padding: "10px 14px", minWidth: 160 }}>
      <p className="text-[11px] font-semibold text-muted-foreground mb-2">{label}</p>
      <p className="text-[12px]" style={{ color: "#D97757" }}>Entradas: {fmt(entradas)}</p>
      <p className="text-[12px]" style={{ color: "#9A9A95" }}>Saídas: {fmt(saidas)}</p>
      <p className="text-[12px] font-semibold mt-1 pt-1" style={{ borderTop: "1px solid rgba(248,248,246,0.08)", color: saldo >= 0 ? "#4ade80" : "#f87171" }}>
        Saldo: {fmt(saldo)}
      </p>
    </div>
  );
};

interface CashFlowChartProps {
  data: CashFlowMonth[];
}

export function CashFlowChart({ data }: CashFlowChartProps) {
  return (
    <div
      className="p-5"
      style={{ background: "#2C2C2A", border: "1px solid rgba(248,248,246,0.08)", borderRadius: "10px" }}
    >
      <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground/70 mb-4" style={{ letterSpacing: "0.14em" }}>
        Fluxo de Caixa — Últimos 6 meses
      </p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }} barGap={3}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(248,248,246,0.05)" vertical={false} />
          <XAxis dataKey="mes" tick={{ fill: "#9A9A95", fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={fmt} tick={{ fill: "#9A9A95", fontSize: 10 }} axisLine={false} tickLine={false} width={60} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(248,248,246,0.03)" }} />
          <Legend
            wrapperStyle={{ fontSize: 11, color: "#9A9A95", paddingTop: 12 }}
            formatter={(v) => v === "entradas" ? "Entradas" : "Saídas"}
          />
          <Bar dataKey="entradas" name="entradas" fill="#D97757" radius={[4, 4, 0, 0]} maxBarSize={32} />
          <Bar dataKey="saidas" name="saidas" fill="rgba(154,154,149,0.35)" radius={[4, 4, 0, 0]} maxBarSize={32} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
