"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Client } from "@/lib/mock-data";

interface Resumo {
  faturamento: string;
  resultado: string;
  tendencia: "up" | "down" | "neutral";
}

interface ReportListCardProps {
  client: Client;
  resumo?: Resumo;
}

export function ReportListCard({ client, resumo }: ReportListCardProps) {
  const initials = client.name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const hasReport = !!resumo;

  return (
    <Link
      href={hasReport ? `/relatorios/${client.id}` : "#"}
      className="group flex items-center justify-between gap-4 p-5 transition-all duration-150"
      style={{
        background: "#2C2C2A",
        border: "1px solid rgba(248,248,246,0.08)",
        borderRadius: "10px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.20)",
        opacity: hasReport ? 1 : 0.45,
        pointerEvents: hasReport ? "auto" : "none",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(217,119,87,0.35)";
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 16px rgba(217,119,87,0.10), 0 2px 6px rgba(0,0,0,0.20)";
        (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(248,248,246,0.08)";
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 1px 3px rgba(0,0,0,0.20)";
        (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
      }}
    >
      {/* Left: identity */}
      <div className="flex items-center gap-4 min-w-0">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center text-[13px] font-semibold"
          style={{
            background: "rgba(217,119,87,0.12)",
            color: "#D97757",
            borderRadius: "8px",
            border: "1px solid rgba(217,119,87,0.22)",
          }}
        >
          {initials}
        </div>
        <div className="min-w-0">
          <p className="text-[14px] font-semibold text-foreground truncate">{client.name}</p>
          <p className="text-[12px] text-muted-foreground mt-0.5 truncate">{client.description}</p>
        </div>
      </div>

      {/* Right: numbers + arrow */}
      {resumo && (
        <div className="flex items-center gap-8 shrink-0">
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground/50 mb-0.5" style={{ letterSpacing: "0.12em" }}>
              Faturamento
            </p>
            <p className="text-[13px] font-semibold text-foreground">{resumo.faturamento}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground/50 mb-0.5" style={{ letterSpacing: "0.12em" }}>
              Resultado
            </p>
            <p
              className="text-[13px] font-semibold"
              style={{
                color: resumo.tendencia === "up" ? "#4ade80" : resumo.tendencia === "down" ? "#f87171" : "#F8F8F6",
              }}
            >
              {resumo.resultado}
            </p>
          </div>
          <div
            className="flex h-8 w-8 items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
            style={{ background: "rgba(217,119,87,0.12)", borderRadius: "6px" }}
          >
            <ArrowRight className="h-4 w-4" style={{ color: "#D97757" }} />
          </div>
        </div>
      )}
    </Link>
  );
}
