"use client";

import { useState } from "react";
import { Paperclip, Send, Mic } from "lucide-react";

export function ChatInputBox() {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const canSend = value.trim().length > 0;

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground/60" style={{ letterSpacing: "0.16em" }}>
        Nova Consulta
      </p>

      <div
        className="transition-all duration-200"
        style={{
          background: "#2C2C2A",
          border: `1.5px solid ${focused ? "rgba(217,119,87,0.55)" : "rgba(248,248,246,0.09)"}`,
          borderRadius: "10px",
          boxShadow: focused
            ? "0 0 0 3px rgba(217,119,87,0.10), 0 2px 10px rgba(0,0,0,0.20)"
            : "0 1px 4px rgba(0,0,0,0.20)",
        }}
      >
        <textarea
          rows={4}
          placeholder="Descreva a análise ou consulta para este cliente..."
          className="w-full resize-none bg-transparent px-4 pt-4 pb-2 text-[13px] leading-relaxed text-foreground placeholder:text-muted-foreground/40 outline-none"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) e.preventDefault();
          }}
        />

        {/* Toolbar */}
        <div
          className="flex items-center justify-between px-3 pb-3 pt-2"
          style={{ borderTop: "1px solid rgba(248,248,246,0.06)" }}
        >
          <div className="flex items-center gap-1">
            <button
              className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
            >
              <Paperclip className="h-3.5 w-3.5" />
              Anexar
            </button>
            <button
              className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
            >
              <Mic className="h-3.5 w-3.5" />
              Voz
            </button>
          </div>

          <button
            disabled={!canSend}
            className="flex items-center gap-2 px-4 py-1.5 text-[12px] font-semibold transition-all duration-150"
            style={{
              background: canSend ? "#D97757" : "rgba(217,119,87,0.12)",
              color: canSend ? "#1F1F1E" : "rgba(217,119,87,0.35)",
              borderRadius: "8px",
              cursor: canSend ? "pointer" : "not-allowed",
              boxShadow: canSend ? "0 1px 6px rgba(217,119,87,0.35)" : "none",
            }}
            onMouseEnter={(e) => {
              if (!canSend) return;
              e.currentTarget.style.background = "#C4623E";
              e.currentTarget.style.boxShadow = "0 2px 10px rgba(217,119,87,0.45)";
            }}
            onMouseLeave={(e) => {
              if (!canSend) return;
              e.currentTarget.style.background = "#D97757";
              e.currentTarget.style.boxShadow = "0 1px 6px rgba(217,119,87,0.35)";
            }}
          >
            Enviar
            <Send className="h-3 w-3" />
          </button>
        </div>
      </div>

      <p className="text-[11px] text-muted-foreground/35">
        Shift+Enter para nova linha
      </p>
    </div>
  );
}
