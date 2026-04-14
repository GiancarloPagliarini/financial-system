"use client";

import Link from "next/link";
import { Plus, BarChart2, ArrowRight } from "lucide-react";
import { FileCard } from "@/components/client-detail/FileCard";
import { getReportByClientId } from "@/lib/mock-reports";
import type { Client, ClientFile } from "@/lib/mock-data";

interface ClientRightPanelProps {
  client: Client;
  files: ClientFile[];
}

function PanelSection({
  title,
  onAdd,
  children,
}: {
  title: string;
  onAdd?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: "#2C2C2A",
        border: "1px solid rgba(248,248,246,0.08)",
        borderRadius: "10px",
      }}
    >
      {/* Section header */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ borderBottom: "1px solid rgba(248,248,246,0.06)" }}
      >
        <span
          className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/85"
          style={{ letterSpacing: "0.18em" }}
        >
          {title}
        </span>
        {onAdd && (
          <button
            className="flex h-5 w-5 items-center justify-center text-muted-foreground/70 transition-colors hover:text-muted-foreground/70"
            onClick={onAdd}
            style={{ borderRadius: "2px" }}
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export function ClientRightPanel({ client, files }: ClientRightPanelProps) {
  const capacityPct = Math.min(Math.round((files.length / 20) * 100), 100);
  const hasReport = !!getReportByClientId(client.id);

  return (
    <div className="flex w-72 shrink-0 flex-col gap-3">

      {/* Instructions */}
      <PanelSection title="Instruções do Agente" onAdd={() => {}}>
        {client.instructions ? (
          <p
            className="whitespace-pre-line text-[12px] leading-relaxed text-foreground/90"
            style={{ fontFamily: "var(--font-geist-mono), monospace" }}
          >
            {client.instructions}
          </p>
        ) : (
          <p className="text-[12px] text-muted-foreground/70 italic">
            Nenhuma instrução configurada.
          </p>
        )}
      </PanelSection>

      {/* Files */}
      <PanelSection title="Documentos" onAdd={() => {}}>
        {/* Capacity bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-muted-foreground/75" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
              Capacidade utilizada
            </span>
            <span className="text-[10px] font-medium text-muted-foreground/85" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
              {capacityPct}%
            </span>
          </div>
          <div
            className="h-0.5 w-full overflow-hidden"
            style={{ background: "rgba(248,248,246,0.06)", borderRadius: "1px" }}
          >
            <div
              className="h-full transition-all"
              style={{
                width: `${capacityPct}%`,
                background: "linear-gradient(90deg, rgba(217,119,87,0.60), #D97757)",
                borderRadius: "1px",
              }}
            />
          </div>
        </div>

        {/* File list */}
        {files.length > 0 ? (
          <div className="flex flex-col gap-2">
            {files.map((file) => (
              <FileCard key={file.id} file={file} />
            ))}
          </div>
        ) : (
          <p className="text-[12px] text-muted-foreground/70 italic">
            Nenhum documento adicionado.
          </p>
        )}
      </PanelSection>

      {/* Report shortcut */}
      <Link
        href={hasReport ? `/relatorios/${client.id}` : "#"}
        className="group flex items-center justify-between px-4 py-3.5 transition-all"
        style={{
          background: "#2C2C2A",
          border: `1px solid ${hasReport ? "rgba(217,119,87,0.22)" : "rgba(248,248,246,0.08)"}`,
          borderRadius: "10px",
          opacity: hasReport ? 1 : 0.4,
          pointerEvents: hasReport ? "auto" : "none",
          textDecoration: "none",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget;
          el.style.borderColor = "rgba(217,119,87,0.50)";
          el.style.background = "rgba(217,119,87,0.06)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget;
          el.style.borderColor = "rgba(217,119,87,0.22)";
          el.style.background = "#2C2C2A";
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-7 w-7 items-center justify-center shrink-0"
            style={{
              background: "rgba(217,119,87,0.12)",
              borderRadius: "6px",
            }}
          >
            <BarChart2 className="h-3.5 w-3.5" style={{ color: "#D97757" }} />
          </div>
          <div>
            <p className="text-[12px] font-semibold text-foreground">Relatório Financeiro</p>
            <p className="text-[10px] text-muted-foreground/60 mt-0.5">
              {hasReport ? "Mar 2025 · Ver dashboard" : "Sem relatório disponível"}
            </p>
          </div>
        </div>
        <ArrowRight
          className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
          style={{ color: "#D97757" }}
        />
      </Link>
    </div>
  );
}
