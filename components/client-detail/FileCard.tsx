"use client";

import { FileSpreadsheet, FileText, FileType, Table } from "lucide-react";
import type { ClientFile } from "@/lib/mock-data";

const typeConfig: Record<
  ClientFile["type"],
  { icon: React.ElementType; label: string; color: string; bg: string; border: string }
> = {
  XLSX: { icon: FileSpreadsheet, label: "XLSX", color: "oklch(0.68 0.14 155)", bg: "oklch(0.68 0.14 155 / 8%)",  border: "oklch(0.68 0.14 155 / 25%)" },
  CSV:  { icon: Table,           label: "CSV",  color: "oklch(0.68 0.14 155)", bg: "oklch(0.68 0.14 155 / 8%)",  border: "oklch(0.68 0.14 155 / 25%)" },
  PDF:  { icon: FileText,        label: "PDF",  color: "oklch(0.62 0.18 28)",  bg: "oklch(0.62 0.18 28 / 8%)",   border: "oklch(0.62 0.18 28 / 25%)"  },
  DOCX: { icon: FileType,        label: "DOCX", color: "oklch(0.60 0.15 240)", bg: "oklch(0.60 0.15 240 / 8%)",  border: "oklch(0.60 0.15 240 / 25%)" },
  MD:   { icon: FileText,        label: "MD",   color: "oklch(0.50 0.01 250)", bg: "oklch(0.50 0.01 250 / 8%)",  border: "oklch(0.50 0.01 250 / 25%)" },
};

interface FileCardProps {
  file: ClientFile;
}

export function FileCard({ file }: FileCardProps) {
  const cfg = typeConfig[file.type];
  const Icon = cfg.icon;

  return (
    <div
      className="group flex cursor-pointer items-start gap-3 p-3 transition-all duration-150"
      style={{
        border: "1px solid oklch(1 0 0 / 6%)",
        borderRadius: "8px",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "oklch(1 0 0 / 14%)";
        (e.currentTarget as HTMLDivElement).style.background = "oklch(1 0 0 / 2%)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "oklch(1 0 0 / 6%)";
        (e.currentTarget as HTMLDivElement).style.background = "transparent";
      }}
    >
      <div
        className="flex h-8 w-8 shrink-0 items-center justify-center"
        style={{ background: cfg.bg, border: `1px solid ${cfg.border}`, borderRadius: "8px" }}
      >
        <Icon className="h-4 w-4" style={{ color: cfg.color }} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[12px] font-medium text-foreground/95 group-hover:text-foreground/95 transition-colors">
          {file.name}
        </p>
        <p
          className="mt-0.5 text-[10px] text-muted-foreground/80"
          style={{ fontFamily: "var(--font-geist-mono), monospace" }}
        >
          {file.size} · {file.uploadedAt}
        </p>
      </div>
      <span
        className="shrink-0 self-start px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-widest"
        style={{ background: cfg.bg, border: `1px solid ${cfg.border}`, color: cfg.color, borderRadius: "8px", letterSpacing: "0.1em" }}
      >
        {cfg.label}
      </span>
    </div>
  );
}
