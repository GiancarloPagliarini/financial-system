import { CLIENTS } from "@/lib/mock-data";
import { ReportListCard } from "@/components/reports/ReportListCard";

const resumo: Record<string, { faturamento: string; resultado: string; tendencia: "up" | "down" | "neutral" }> = {
  "eva-saude":      { faturamento: "R$ 182.400",   resultado: "R$ 18.600",    tendencia: "up" },
  "feel-run":       { faturamento: "R$ 394.000",   resultado: "R$ 52.300",    tendencia: "up" },
  "aladar-seniors": { faturamento: "R$ 95.200",    resultado: "R$ 14.800",    tendencia: "neutral" },
  "techvision":     { faturamento: "R$ 28.000",    resultado: "(R$ 196.000)", tendencia: "down" },
  "grupo-nexus":    { faturamento: "R$ 1.240.000", resultado: "(R$ 132.000)", tendencia: "down" },
};

export default function RelatoriosPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-8 pt-12 pb-12">
      <div className="mb-8">
        <p className="text-[10px] font-semibold uppercase tracking-widest mb-1.5" style={{ color: "#D97757", letterSpacing: "0.20em" }}>
          Visão Consolidada
        </p>
        <h1 className="text-4xl font-semibold text-foreground tracking-tight">Relatórios</h1>
        <p className="mt-2 text-[13px] text-muted-foreground">
          Relatórios financeiros individuais por cliente · Competência Mar 2025
        </p>
      </div>

      <div className="h-px mb-8" style={{ background: "rgba(248,248,246,0.08)" }} />

      <div className="flex flex-col gap-3">
        {CLIENTS.map((client) => (
          <ReportListCard
            key={client.id}
            client={client}
            resumo={resumo[client.id]}
          />
        ))}
      </div>
    </div>
  );
}
