"use client";

import Link from "next/link";
import { ArrowLeft, MoreHorizontal, Star } from "lucide-react";
import { ChatInputBox } from "@/components/client-detail/ChatInputBox";
import { ConversationList } from "@/components/client-detail/ConversationList";
import { ClientRightPanel } from "@/components/client-detail/ClientRightPanel";
import type { Client, Conversation, ClientFile } from "@/lib/mock-data";

interface ClientDetailViewProps {
  client: Client;
  conversations: Conversation[];
  files: ClientFile[];
}

const statusConfig = {
  ativo:    { label: "Ativo",    dot: "#D97757",  text: "#D97757",  bg: "rgba(217,119,87,0.08)",  border: "rgba(217,119,87,0.30)" },
  pendente: { label: "Pendente", dot: "oklch(0.72 0.12 60)",  text: "oklch(0.72 0.12 60)",  bg: "oklch(0.72 0.12 60 / 8%)",  border: "oklch(0.72 0.12 60 / 30%)" },
  inativo:  { label: "Inativo",  dot: "oklch(0.40 0.01 250)", text: "oklch(0.45 0.01 250)", bg: "oklch(0.40 0.01 250 / 8%)", border: "oklch(0.40 0.01 250 / 30%)" },
};

export function ClientDetailView({ client, conversations, files }: ClientDetailViewProps) {
  const status = statusConfig[client.status];

  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <div className="mx-auto w-full max-w-5xl px-8 py-10">

        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-muted-foreground/85 transition-colors hover:text-muted-foreground"
          style={{ letterSpacing: "0.14em" }}
        >
          <ArrowLeft className="h-3 w-3" />
          Todos os clientes
        </Link>

        {/* Main content */}
        <div className="mt-8 flex flex-1 gap-8">
          {/* Left column */}
          <div className="flex min-w-0 flex-1 flex-col gap-6">

            {/* Title row */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className="flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-medium uppercase tracking-widest"
                    style={{
                      background: status.bg,
                      border: `1px solid ${status.border}`,
                      color: status.text,
                      borderRadius: "2px",
                      letterSpacing: "0.14em",
                    }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: status.dot }} />
                    {status.label}
                  </span>
                </div>
                <h1
                  className="text-3xl font-normal leading-tight text-foreground"
                 
                >
                  {client.name}
                </h1>
                {client.description && (
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground max-w-lg">
                    {client.description}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  className="flex h-8 w-8 items-center justify-center transition-colors text-muted-foreground/80 hover:text-muted-foreground"
                  style={{ border: "1px solid transparent", borderRadius: "2px" }}
                >
                  <Star className="h-4 w-4" />
                </button>
                <button
                  className="flex h-8 w-8 items-center justify-center transition-colors text-muted-foreground/80 hover:text-muted-foreground"
                  style={{ border: "1px solid transparent", borderRadius: "2px" }}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-border" />

            {/* Chat input */}
            <ChatInputBox />

            {/* Past conversations */}
            {conversations.length > 0 && (
              <div>
                <p
                  className="mb-3 text-[10px] uppercase tracking-widest text-muted-foreground/80 font-medium"
                  style={{ letterSpacing: "0.18em" }}
                >
                  Conversas Anteriores
                </p>
                <ConversationList conversations={conversations} />
              </div>
            )}
          </div>

          {/* Right panel */}
          <ClientRightPanel client={client} files={files} />
        </div>
      </div>
    </div>
  );
}
