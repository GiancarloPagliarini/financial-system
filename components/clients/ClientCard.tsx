"use client";

import Link from "next/link";
import type { Client } from "@/lib/mock-data";

interface ClientCardProps {
  client: Client;
}

const statusConfig = {
  ativo:    { label: "Ativo",    dot: "#D97757", text: "#D97757", bg: "rgba(217,119,87,0.10)", border: "rgba(217,119,87,0.28)" },
  pendente: { label: "Pendente", dot: "#C8A44A", text: "#C8A44A", bg: "rgba(200,164,74,0.10)", border: "rgba(200,164,74,0.28)" },
  inativo:  { label: "Inativo",  dot: "#6B7280", text: "#9A9A95", bg: "rgba(107,114,128,0.10)", border: "rgba(107,114,128,0.22)" },
};

function getInitials(name: string) {
  return name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

export function ClientCard({ client }: ClientCardProps) {
  const status = statusConfig[client.status];

  return (
    <Link href={`/clientes/${client.id}`} className="group block">
      <div
        className="relative flex h-full flex-col cursor-pointer overflow-hidden transition-all duration-200"
        style={{
          background: "#2C2C2A",
          border: "1px solid rgba(248,248,246,0.08)",
          borderRadius: "10px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.25), 0 1px 2px rgba(0,0,0,0.15)",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = "rgba(217,119,87,0.35)";
          el.style.boxShadow = "0 4px 20px rgba(217,119,87,0.12), 0 2px 8px rgba(0,0,0,0.25)";
          el.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = "rgba(248,248,246,0.08)";
          el.style.boxShadow = "0 1px 3px rgba(0,0,0,0.25), 0 1px 2px rgba(0,0,0,0.15)";
          el.style.transform = "translateY(0)";
        }}
      >
        {/* Accent bar top */}
        <div
          className="h-[3px] w-full"
          style={{ background: "linear-gradient(90deg, rgba(217,119,87,0.7), rgba(217,119,87,0.2), transparent)" }}
        />

        <div className="flex flex-1 flex-col p-5">
          {/* Header: monogram + name + status */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center text-[12px] font-semibold"
                style={{
                  background: "rgba(217,119,87,0.12)",
                  color: "#D97757",
                  borderRadius: "8px",
                  border: "1px solid rgba(217,119,87,0.22)",
                }}
              >
                {getInitials(client.name)}
              </div>
              <h3 className="text-[15px] font-semibold leading-snug text-foreground tracking-tight">
                {client.name}
              </h3>
            </div>

            <span
              className="flex shrink-0 items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium"
              style={{
                background: status.bg,
                border: `1px solid ${status.border}`,
                color: status.text,
                borderRadius: "20px",
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: status.dot }} />
              {status.label}
            </span>
          </div>

          {/* Description */}
          {client.description && (
            <p className="mb-4 text-[13px] leading-relaxed text-muted-foreground line-clamp-2 flex-1">
              {client.description}
            </p>
          )}

          {/* Financial context chip */}
          {client.instructions && (
            <div
              className="mb-4 px-3 py-2 text-[11px] leading-relaxed text-muted-foreground line-clamp-1"
              style={{
                background: "#353533",
                borderRadius: "6px",
                fontFamily: "var(--font-geist-mono), monospace",
              }}
            >
              {client.instructions.split("\n")[0]}
            </div>
          )}

          {/* Footer */}
          <div
            className="flex items-center justify-between pt-3 mt-auto"
            style={{ borderTop: "1px solid rgba(248,248,246,0.07)" }}
          >
            <span
              className="text-[11px] text-muted-foreground/70"
              style={{ fontFamily: "var(--font-geist-mono), monospace" }}
            >
              {client.updatedAt}
            </span>
            <span
              className="flex items-center gap-1 text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-all duration-200"
              style={{ color: "#D97757" }}
            >
              Ver detalhes
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
