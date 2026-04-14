"use client";

import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { CLIENTS, CONVERSATIONS } from "@/lib/mock-data";

export default function ConversasPage() {
  // Group conversations by client
  const byClient = CLIENTS.map((client) => ({
    client,
    conversations: CONVERSATIONS.filter((c) => c.clientId === client.id),
  })).filter((g) => g.conversations.length > 0);

  return (
    <div className="mx-auto w-full max-w-3xl px-8 pt-12 pb-12">
      {/* Header */}
      <div className="mb-8">
        <p
          className="text-[10px] font-semibold uppercase tracking-widest mb-1.5"
          style={{ color: "#D97757", letterSpacing: "0.20em" }}
        >
          Histórico
        </p>
        <h1 className="text-4xl font-semibold text-foreground tracking-tight">Conversas</h1>
        <p className="mt-2 text-[13px] text-muted-foreground">
          Todas as consultas e análises registradas por cliente
        </p>
      </div>

      <div className="h-px mb-8" style={{ background: "rgba(248,248,246,0.08)" }} />

      <div className="flex flex-col gap-8">
        {byClient.map(({ client, conversations }) => {
          const initials = client.name
            .split(" ")
            .slice(0, 2)
            .map((w) => w[0])
            .join("")
            .toUpperCase();

          return (
            <div key={client.id}>
              {/* Client label */}
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="flex h-7 w-7 shrink-0 items-center justify-center text-[11px] font-semibold"
                  style={{
                    background: "rgba(217,119,87,0.12)",
                    color: "#D97757",
                    borderRadius: "6px",
                    border: "1px solid rgba(217,119,87,0.20)",
                  }}
                >
                  {initials}
                </div>
                <span className="text-[12px] font-semibold text-foreground/80">{client.name}</span>
                <span
                  className="text-[10px] text-muted-foreground/50 ml-1"
                  style={{ fontFamily: "var(--font-geist-mono), monospace" }}
                >
                  {conversations.length} conversa{conversations.length !== 1 ? "s" : ""}
                </span>
              </div>

              {/* Conversation list */}
              <div
                style={{
                  border: "1px solid rgba(248,248,246,0.08)",
                  borderRadius: "10px",
                  overflow: "hidden",
                }}
              >
                {conversations.map((conv, idx) => (
                  <ConversationRow
                    key={conv.id}
                    id={conv.id}
                    title={conv.title}
                    lastMessageAt={conv.lastMessageAt}
                    isLast={idx === conversations.length - 1}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ConversationRow({
  id,
  title,
  lastMessageAt,
  isLast,
}: {
  id: string;
  title: string;
  lastMessageAt: string;
  isLast: boolean;
}) {
  return (
    <Link
      href={`/conversas/${id}`}
      className="group flex items-center gap-3 px-5 py-4 transition-colors duration-150"
      style={{
        background: "#2C2C2A",
        borderBottom: isLast ? "none" : "1px solid rgba(248,248,246,0.06)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.background = "rgba(217,119,87,0.05)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.background = "#2C2C2A";
      }}
    >
      <MessageSquare
        className="h-3.5 w-3.5 shrink-0 transition-colors"
        style={{ color: "rgba(217,119,87,0.45)" }}
      />
      <div className="flex-1 min-w-0">
        <p className="text-[13px] text-foreground/90 truncate">{title}</p>
      </div>
      <span
        className="shrink-0 text-[11px] text-muted-foreground/50"
        style={{ fontFamily: "var(--font-geist-mono), monospace" }}
      >
        {lastMessageAt}
      </span>
      <span
        className="shrink-0 text-[12px] opacity-0 group-hover:opacity-100 transition-opacity ml-2"
        style={{ color: "#D97757" }}
      >
        →
      </span>
    </Link>
  );
}
