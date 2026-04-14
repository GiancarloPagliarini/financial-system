"use client";

import { Search, Plus, SlidersHorizontal } from "lucide-react";

interface ClientsHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  onNewClient?: () => void;
}

export function ClientsHeader({
  search,
  onSearchChange,
  onNewClient,
}: ClientsHeaderProps) {
  return (
    <div className="mx-auto w-full max-w-4xl px-8 pt-12 pb-8">

      {/* Top row: eyebrow + action */}
      <div className="flex items-start justify-between">
        <div>
          <p
            className="mb-1.5 text-[10px] uppercase tracking-widest font-medium"
            style={{ color: "#D97757", letterSpacing: "0.2em" }}
          >
            Carteira de Clientes
          </p>
          <h1
            className="text-4xl font-normal leading-tight text-foreground"
           
          >
            Clientes
          </h1>
        </div>

        <button
          onClick={onNewClient}
          className="flex items-center gap-2 px-4 py-2 text-[12px] font-medium uppercase tracking-widest transition-all duration-150"
          style={{
            background: "rgba(217,119,87,0.10)",
            border: "1px solid rgba(217,119,87,0.35)",
            color: "#D97757",
            borderRadius: "2px",
            letterSpacing: "0.14em",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(217,119,87,0.18)";
            e.currentTarget.style.borderColor = "rgba(217,119,87,0.60)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(217,119,87,0.10)";
            e.currentTarget.style.borderColor = "rgba(217,119,87,0.35)";
          }}
        >
          <Plus className="h-3.5 w-3.5" />
          Novo Cliente
        </button>
      </div>

      {/* Divider */}
      <div className="mt-7 mb-6 h-px bg-border" />

      {/* Search + filter row */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search
            className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
            style={{ color: "#9A9A95" }}
          />
          <input
            type="text"
            placeholder="Pesquisar por nome, setor ou situação..."
            className="w-full bg-transparent py-2.5 pl-10 pr-4 text-[13px] text-foreground outline-none placeholder:text-muted-foreground/40 transition-colors"
            style={{
              border: "1px solid rgba(248,248,246,0.08)",
              borderRadius: "2px",
            }}
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "rgba(217,119,87,0.40)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "rgba(248,248,246,0.08)";
            }}
          />
        </div>

        <button
          className="flex items-center gap-2 px-3.5 py-2.5 text-[12px] font-medium transition-all duration-150"
          style={{
            border: "1px solid rgba(248,248,246,0.08)",
            borderRadius: "2px",
            color: "#9A9A95",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "oklch(1 0 0 / 16%)";
            e.currentTarget.style.color = "#9A9A95";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "rgba(248,248,246,0.08)";
            e.currentTarget.style.color = "#9A9A95";
          }}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filtrar
        </button>
      </div>
    </div>
  );
}
