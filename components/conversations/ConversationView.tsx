"use client";

import Link from "next/link";
import { ArrowLeft, Bot, User } from "lucide-react";
import type { Conversation, Client, Message } from "@/lib/mock-data";

interface ConversationViewProps {
  conversation: Conversation;
  client: Client;
  messages: Message[];
}

export function ConversationView({ conversation, client, messages }: ConversationViewProps) {
  return (
    <div className="flex flex-col min-h-full">
      <div className="mx-auto w-full max-w-3xl px-8 py-10 flex flex-col flex-1">

        {/* Back */}
        <Link
          href="/conversas"
          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-muted-foreground/50 transition-colors hover:text-muted-foreground mb-8 self-start"
          style={{ letterSpacing: "0.14em" }}
        >
          <ArrowLeft className="h-3 w-3" />
          Todas as conversas
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="text-[10px] font-semibold uppercase tracking-widest"
              style={{ color: "#D97757", letterSpacing: "0.20em" }}
            >
              {client.name}
            </span>
            <span className="text-muted-foreground/30 text-[10px]">·</span>
            <span
              className="text-[10px] text-muted-foreground/50"
              style={{ fontFamily: "var(--font-geist-mono), monospace" }}
            >
              {conversation.lastMessageAt}
            </span>
          </div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight leading-snug">
            {conversation.title}
          </h1>
        </div>

        <div className="h-px mb-8" style={{ background: "rgba(248,248,246,0.08)" }} />

        {/* Messages */}
        <div className="flex flex-col gap-6">
          {messages.map((msg) =>
            msg.role === "user" ? (
              <UserMessage key={msg.id} message={msg} />
            ) : (
              <AssistantMessage key={msg.id} message={msg} />
            )
          )}
        </div>
      </div>
    </div>
  );
}

function UserMessage({ message }: { message: Message }) {
  return (
    <div className="flex items-start gap-3 justify-end">
      <div
        className="max-w-[78%] rounded-xl px-4 py-3"
        style={{
          background: "rgba(217,119,87,0.12)",
          border: "1px solid rgba(217,119,87,0.22)",
        }}
      >
        <p className="text-[13px] leading-relaxed text-foreground/90 whitespace-pre-wrap">
          {message.content}
        </p>
        <p
          className="mt-1.5 text-[10px] text-muted-foreground/45 text-right"
          style={{ fontFamily: "var(--font-geist-mono), monospace" }}
        >
          {message.sentAt}
        </p>
      </div>
      <div
        className="flex h-8 w-8 shrink-0 items-center justify-center mt-0.5"
        style={{
          background: "rgba(217,119,87,0.10)",
          border: "1px solid rgba(217,119,87,0.20)",
          borderRadius: "8px",
        }}
      >
        <User className="h-3.5 w-3.5" style={{ color: "#D97757" }} />
      </div>
    </div>
  );
}

function AssistantMessage({ message }: { message: Message }) {
  // Minimal markdown-ish rendering: bold (**text**) and tables
  const lines = message.content.split("\n");

  return (
    <div className="flex items-start gap-3">
      <div
        className="flex h-8 w-8 shrink-0 items-center justify-center mt-0.5"
        style={{
          background: "rgba(248,248,246,0.06)",
          border: "1px solid rgba(248,248,246,0.10)",
          borderRadius: "8px",
        }}
      >
        <Bot className="h-3.5 w-3.5" style={{ color: "#9A9A95" }} />
      </div>
      <div
        className="flex-1 rounded-xl px-5 py-4"
        style={{
          background: "#2C2C2A",
          border: "1px solid rgba(248,248,246,0.08)",
        }}
      >
        <div className="flex flex-col gap-1.5">
          {lines.map((line, i) => (
            <MessageLine key={i} line={line} />
          ))}
        </div>
        <p
          className="mt-3 text-[10px] text-muted-foreground/40"
          style={{ fontFamily: "var(--font-geist-mono), monospace" }}
        >
          {message.sentAt}
        </p>
      </div>
    </div>
  );
}

function MessageLine({ line }: { line: string }) {
  // Table row
  if (line.startsWith("|")) {
    const cells = line.split("|").filter((_, i, arr) => i > 0 && i < arr.length - 1);
    const isSeparator = cells.every((c) => /^[-:\s]+$/.test(c));
    if (isSeparator) return null;
    return (
      <div className="flex gap-0 text-[12px] font-mono border-b" style={{ borderColor: "rgba(248,248,246,0.06)" }}>
        {cells.map((cell, i) => (
          <span
            key={i}
            className="flex-1 py-1 px-2 text-foreground/80"
            style={{ minWidth: 0 }}
            dangerouslySetInnerHTML={{ __html: renderInline(cell.trim()) }}
          />
        ))}
      </div>
    );
  }

  // Empty line
  if (line.trim() === "") return <div className="h-1" />;

  return (
    <p
      className="text-[13px] leading-relaxed text-foreground/85"
      dangerouslySetInnerHTML={{ __html: renderInline(line) }}
    />
  );
}

function renderInline(text: string): string {
  return text
    // **bold**
    .replace(/\*\*(.+?)\*\*/g, '<strong style="color:#F8F8F6;font-weight:600">$1</strong>')
    // `code`
    .replace(/`(.+?)`/g, '<code style="font-family:var(--font-geist-mono),monospace;font-size:11px;background:rgba(248,248,246,0.06);padding:1px 4px;border-radius:3px">$1</code>');
}
