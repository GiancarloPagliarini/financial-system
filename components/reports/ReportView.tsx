"use client";

import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { KPICard } from "@/components/reports/KPICard";
import { RevenueChart } from "@/components/reports/RevenueChart";
import { ExpenseChart } from "@/components/reports/ExpenseChart";
import { CashFlowChart } from "@/components/reports/CashFlowChart";
import { DRETable } from "@/components/reports/DRETable";
import type { Client } from "@/lib/mock-data";
import type { ClientReport } from "@/lib/mock-reports";

interface ReportViewProps {
  client: Client;
  report: ClientReport;
}

export function ReportView({ client, report }: ReportViewProps) {
  return (
    <div className="min-h-full">
      <div className="mx-auto w-full max-w-5xl px-8 py-10">

        {/* Back */}
        <Link
          href="/relatorios"
          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-muted-foreground/50 transition-colors hover:text-muted-foreground mb-8"
          style={{ letterSpacing: "0.14em" }}
        >
          <ArrowLeft className="h-3 w-3" />
          Todos os relatórios
        </Link>

        {/* Page header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest mb-1.5" style={{ color: "#D97757", letterSpacing: "0.20em" }}>
              Relatório Financeiro · {report.competencia}
            </p>
            <h1 className="text-3xl font-semibold text-foreground tracking-tight">{client.name}</h1>
            <p className="mt-1.5 text-[13px] text-muted-foreground">{report.regime}</p>
          </div>
          <button
            className="flex items-center gap-2 px-4 py-2 text-[12px] font-medium transition-all"
            style={{
              background: "rgba(217,119,87,0.10)",
              border: "1px solid rgba(217,119,87,0.28)",
              color: "#D97757",
              borderRadius: "8px",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.background = "rgba(217,119,87,0.20)";
              el.style.borderColor = "rgba(217,119,87,0.55)";
              el.style.boxShadow = "0 0 0 3px rgba(217,119,87,0.10)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.background = "rgba(217,119,87,0.10)";
              el.style.borderColor = "rgba(217,119,87,0.28)";
              el.style.boxShadow = "none";
            }}
          >
            <Download className="h-3.5 w-3.5" />
            Exportar PDF
          </button>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-6">
          {report.kpis.map((kpi) => (
            <KPICard key={kpi.label} kpi={kpi} />
          ))}
        </div>

        {/* Revenue + Expenses */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 mb-4">
          <div className="lg:col-span-2">
            <RevenueChart data={report.receitaMensal} />
          </div>
          <div>
            <ExpenseChart data={report.despesasCategorias} />
          </div>
        </div>

        {/* Cash Flow + DRE */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <CashFlowChart data={report.fluxoCaixa} />
          <DRETable items={report.dre} competencia={report.competencia} />
        </div>
      </div>
    </div>
  );
}
