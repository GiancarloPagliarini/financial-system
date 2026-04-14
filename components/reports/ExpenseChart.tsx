"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import type { ExpenseCategory } from "@/lib/mock-reports";

const COLORS = ["#D97757", "#C4623E", "#A8502E", "#7A8A6A", "#5A6A8A", "#9A9A95", "#6A6A60"];

function fmt(v: number) {
  if (v >= 1000000) return `R$ ${(v / 1000000).toFixed(1)}M`;
  if (v >= 1000) return `R$ ${(v / 1000).toFixed(0)}k`;
  return `R$ ${v}`;
}

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div style={{ background: "#1F1F1E", border: "1px solid rgba(248,248,246,0.12)", borderRadius: "8px", padding: "10px 14px" }}>
      <p className="text-[12px] font-semibold text-foreground">{d.categoria}</p>
      <p className="text-[11px] text-muted-foreground">{fmt(d.valor)} · {d.percentual}%</p>
    </div>
  );
};

interface ExpenseChartProps {
  data: ExpenseCategory[];
}

export function ExpenseChart({ data }: ExpenseChartProps) {
  const total = data.reduce((s, d) => s + d.valor, 0);

  return (
    <div
      className="p-5"
      style={{ background: "#2C2C2A", border: "1px solid rgba(248,248,246,0.08)", borderRadius: "10px" }}
    >
      <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground/70 mb-4" style={{ letterSpacing: "0.14em" }}>
        Composição de Despesas
      </p>

      <div className="flex items-center gap-4">
        <div className="shrink-0">
          <ResponsiveContainer width={140} height={140}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={42}
                outerRadius={65}
                dataKey="valor"
                strokeWidth={0}
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-1 flex-col gap-2 min-w-0">
          {data.map((item, i) => (
            <div key={item.categoria} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                <span className="text-[11px] text-muted-foreground truncate">{item.categoria}</span>
              </div>
              <span className="text-[11px] font-medium text-foreground shrink-0">{item.percentual}%</span>
            </div>
          ))}
          <div className="mt-1 pt-2" style={{ borderTop: "1px solid rgba(248,248,246,0.07)" }}>
            <div className="flex justify-between">
              <span className="text-[11px] font-semibold text-muted-foreground">Total</span>
              <span className="text-[11px] font-semibold text-foreground">{fmt(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
