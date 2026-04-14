import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { KPI } from "@/lib/mock-reports";

interface KPICardProps {
  kpi: KPI;
}

export function KPICard({ kpi }: KPICardProps) {
  const isPositive = kpi.variacao !== undefined && kpi.variacao > 0;
  const isNegative = kpi.variacao !== undefined && kpi.variacao < 0;

  return (
    <div
      className="flex flex-col justify-between p-5"
      style={{
        background: "#2C2C2A",
        border: "1px solid rgba(248,248,246,0.08)",
        borderRadius: "10px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.25)",
      }}
    >
      <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground/70" style={{ letterSpacing: "0.14em" }}>
        {kpi.label}
      </p>

      <div className="mt-3 flex items-end justify-between gap-2">
        <span className="text-[22px] font-semibold leading-none text-foreground tracking-tight">
          {kpi.valor}
        </span>

        {kpi.variacao !== undefined && (
          <span
            className="flex items-center gap-1 text-[11px] font-semibold mb-0.5"
            style={{
              color: isPositive ? "#4ade80" : isNegative ? "#f87171" : "#9A9A95",
            }}
          >
            {isPositive ? <TrendingUp className="h-3.5 w-3.5" /> : isNegative ? <TrendingDown className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
            {Math.abs(kpi.variacao)}%
          </span>
        )}
      </div>

      <div className="mt-3 h-px w-full" style={{ background: "rgba(217,119,87,0.20)" }} />
    </div>
  );
}
