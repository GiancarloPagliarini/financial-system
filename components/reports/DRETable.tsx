import type { DREItem } from "@/lib/mock-reports";

function fmt(v: number) {
  const abs = Math.abs(v);
  let s = "";
  if (abs >= 1000000) s = `R$ ${(abs / 1000000).toFixed(2)}M`;
  else if (abs >= 1000) s = `R$ ${abs.toLocaleString("pt-BR")}`;
  else s = `R$ ${abs}`;
  return v < 0 ? `(${s})` : s;
}

interface DRETableProps {
  items: DREItem[];
  competencia: string;
}

export function DRETable({ items, competencia }: DRETableProps) {
  return (
    <div
      style={{ background: "#2C2C2A", border: "1px solid rgba(248,248,246,0.08)", borderRadius: "10px", overflow: "hidden" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-3"
        style={{ borderBottom: "1px solid rgba(248,248,246,0.07)" }}
      >
        <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground/70" style={{ letterSpacing: "0.14em" }}>
          DRE Resumido
        </p>
        <p className="text-[11px] text-muted-foreground/50">{competencia}</p>
      </div>

      <div className="divide-y" style={{ borderColor: "rgba(248,248,246,0.05)" }}>
        {items.map((item, i) => {
          const isNeg = item.valor < 0;
          return (
            <div
              key={i}
              className="flex items-center justify-between px-5 py-2.5"
              style={{
                background: item.highlight ? "rgba(217,119,87,0.07)" : "transparent",
                paddingLeft: item.indent ? "28px" : "20px",
              }}
            >
              <span
                className="text-[12px]"
                style={{
                  color: item.bold ? "#F8F8F6" : "#9A9A95",
                  fontWeight: item.bold ? 600 : 400,
                }}
              >
                {item.label}
              </span>
              <div className="flex items-center gap-4">
                {item.percentual !== undefined && (
                  <span className="text-[11px] text-muted-foreground/50">
                    {item.percentual > 0 ? "+" : ""}{item.percentual}%
                  </span>
                )}
                <span
                  className="text-[12px] font-mono"
                  style={{
                    fontWeight: item.bold ? 600 : 400,
                    color: item.highlight
                      ? isNeg ? "#f87171" : "#D97757"
                      : isNeg
                        ? "#f87171"
                        : item.bold ? "#F8F8F6" : "#9A9A95",
                    minWidth: "110px",
                    textAlign: "right",
                  }}
                >
                  {fmt(item.valor)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
