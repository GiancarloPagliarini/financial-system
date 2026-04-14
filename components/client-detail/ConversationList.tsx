"use client";

import Link from "next/link";
import { MessageSquare } from "lucide-react";
import type { Conversation } from "@/lib/mock-data";

interface ConversationListProps {
  conversations: Conversation[];
}

export function ConversationList({ conversations }: ConversationListProps) {
  if (conversations.length === 0) {
    return (
      <p className="py-4 text-center text-[12px] text-muted-foreground/80">
        Nenhuma conversa registrada.
      </p>
    );
  }

  return (
    <div style={{ border: "1px solid rgba(248,248,246,0.08)", borderRadius: "10px", overflow: "hidden" }}>
      {conversations.map((conv, idx) => (
        <Link
          key={conv.id}
          href={`/conversas/${conv.id}`}
          className="group flex items-start gap-3 px-4 py-3.5 transition-all duration-150"
          style={{
            borderBottom: idx < conversations.length - 1 ? "1px solid rgba(248,248,246,0.06)" : "none",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = "rgba(217,119,87,0.06)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
          }}
        >
          <MessageSquare
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground/70 group-hover:text-muted-foreground/85 transition-colors"
            style={{ color: "rgba(217,119,87,0.50)" }}
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] text-foreground/90 group-hover:text-foreground/90 transition-colors">
              {conv.title}
            </p>
            <p
              className="mt-0.5 text-[11px] text-muted-foreground/75"
              style={{ fontFamily: "var(--font-geist-mono), monospace" }}
            >
              {conv.lastMessageAt}
            </p>
          </div>
          <span
            className="shrink-0 self-center text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ color: "#D97757", letterSpacing: "0.14em" }}
          >
            →
          </span>
        </Link>
      ))}
    </div>
  );
}
