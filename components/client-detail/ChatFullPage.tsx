"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bot, Paperclip, Send, Mic, User } from "lucide-react";
import { getMockResponse } from "@/lib/mock-responses";
import type { Client } from "@/lib/mock-data";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  streaming?: boolean;
}

interface ChatFullPageProps {
  client: Client;
  initialMessage: string;
}

export function ChatFullPage({ client, initialMessage }: ChatFullPageProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [focused, setFocused] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const didInit = useRef(false);

  const canSend = input.trim().length > 0 && !isStreaming;

  function scrollToBottom(behavior: ScrollBehavior = "smooth") {
    bottomRef.current?.scrollIntoView({ behavior });
  }

  // Fire initial message once on mount
  useEffect(() => {
    if (didInit.current || !initialMessage) return;
    didInit.current = true;
    sendMessage(initialMessage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function sendMessage(text: string) {
    if (!text.trim() || isStreaming) return;

    const userId = crypto.randomUUID();
    setMessages((prev) => [...prev, { id: userId, role: "user", content: text }]);
    setTimeout(() => scrollToBottom("instant"), 50);

    await new Promise((r) => setTimeout(r, 650));

    const assistantId = crypto.randomUUID();
    setIsStreaming(true);
    setMessages((prev) => [
      ...prev,
      { id: assistantId, role: "assistant", content: "", streaming: true },
    ]);

    const fullResponse = getMockResponse(text);
    let i = 0;
    const chunkSize = 3;
    const delay = 16;

    await new Promise<void>((resolve) => {
      const interval = setInterval(() => {
        i += chunkSize;
        const partial = fullResponse.slice(0, i);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? { ...m, content: partial, streaming: i < fullResponse.length }
              : m
          )
        );
        scrollToBottom("instant");
        if (i >= fullResponse.length) {
          clearInterval(interval);
          setIsStreaming(false);
          resolve();
        }
      }, delay);
    });
  }

  function handleSend() {
    if (!canSend) return;
    const text = input.trim();
    setInput("");
    textareaRef.current?.focus();
    sendMessage(text);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  const initials = client.name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  return (
    <div className="flex flex-col h-full" style={{ background: "#1F1F1E" }}>

      {/* Top bar */}
      <div
        className="flex items-center gap-4 px-6 py-3 shrink-0"
        style={{ borderBottom: "1px solid rgba(248,248,246,0.07)", background: "#1F1F1E" }}
      >
        <Link
          href={`/clientes/${client.id}`}
          className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-muted-foreground/50 hover:text-muted-foreground transition-colors"
          style={{ letterSpacing: "0.14em" }}
        >
          <ArrowLeft className="h-3 w-3" />
          {client.name}
        </Link>

        <div className="h-3.5 w-px" style={{ background: "rgba(248,248,246,0.12)" }} />

        <span className="text-[12px] text-muted-foreground/40">Nova consulta</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-2xl px-4 py-8 flex flex-col gap-6">

          {/* Empty state */}
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <div
                className="flex h-12 w-12 items-center justify-center text-[16px] font-semibold"
                style={{
                  background: "rgba(217,119,87,0.12)",
                  color: "#D97757",
                  borderRadius: "10px",
                  border: "1px solid rgba(217,119,87,0.22)",
                }}
              >
                {initials}
              </div>
              <div className="text-center">
                <p className="text-[14px] font-semibold text-foreground/80">{client.name}</p>
                <p className="text-[12px] text-muted-foreground/50 mt-1">Como posso ajudar?</p>
              </div>
            </div>
          )}

          {messages.map((msg) =>
            msg.role === "user" ? (
              <UserBubble key={msg.id} content={msg.content} />
            ) : (
              <AssistantBubble key={msg.id} content={msg.content} streaming={msg.streaming} />
            )
          )}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Sticky input */}
      <div
        className="shrink-0 px-4 pb-6 pt-3"
        style={{ background: "#1F1F1E" }}
      >
        <div className="mx-auto w-full max-w-2xl">
          <div
            className="transition-all duration-200"
            style={{
              background: "#2C2C2A",
              border: `1.5px solid ${focused ? "rgba(217,119,87,0.55)" : "rgba(248,248,246,0.09)"}`,
              borderRadius: "12px",
              boxShadow: focused
                ? "0 0 0 3px rgba(217,119,87,0.10), 0 4px 20px rgba(0,0,0,0.30)"
                : "0 2px 8px rgba(0,0,0,0.25)",
            }}
          >
            <textarea
              ref={textareaRef}
              rows={3}
              placeholder="Escreva sua consulta..."
              className="w-full resize-none bg-transparent px-4 pt-4 pb-2 text-[13px] leading-relaxed text-foreground placeholder:text-muted-foreground/35 outline-none"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={handleKeyDown}
              disabled={isStreaming}
            />
            <div
              className="flex items-center justify-between px-3 pb-3 pt-2"
              style={{ borderTop: "1px solid rgba(248,248,246,0.06)" }}
            >
              <div className="flex items-center gap-1">
                <button className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground">
                  <Paperclip className="h-3.5 w-3.5" />
                  Anexar
                </button>
                <button className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground">
                  <Mic className="h-3.5 w-3.5" />
                  Voz
                </button>
              </div>
              <button
                onClick={handleSend}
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
          <p className="mt-2 text-center text-[11px] text-muted-foreground/30">
            Shift+Enter para nova linha
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Bubbles ──────────────────────────────────────────────────────────────────

function UserBubble({ content }: { content: string }) {
  return (
    <div className="flex items-start gap-3 justify-end">
      <div
        className="max-w-[80%] rounded-2xl rounded-tr-sm px-4 py-3"
        style={{
          background: "rgba(217,119,87,0.13)",
          border: "1px solid rgba(217,119,87,0.22)",
        }}
      >
        <p className="text-[13px] leading-relaxed text-foreground/90 whitespace-pre-wrap">
          {content}
        </p>
      </div>
      <div
        className="flex h-7 w-7 shrink-0 items-center justify-center mt-0.5"
        style={{
          background: "rgba(217,119,87,0.10)",
          border: "1px solid rgba(217,119,87,0.20)",
          borderRadius: "6px",
        }}
      >
        <User className="h-3.5 w-3.5" style={{ color: "#D97757" }} />
      </div>
    </div>
  );
}

function AssistantBubble({ content, streaming }: { content: string; streaming?: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="flex h-7 w-7 shrink-0 items-center justify-center mt-0.5"
        style={{
          background: "rgba(248,248,246,0.06)",
          border: "1px solid rgba(248,248,246,0.10)",
          borderRadius: "6px",
        }}
      >
        <Bot className="h-3.5 w-3.5" style={{ color: "#9A9A95" }} />
      </div>

      <div className="flex-1 min-w-0">
        {content === "" ? (
          <div className="flex items-center gap-1.5 py-2">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  background: "#9A9A95",
                  animation: "pulse-dot 1.2s ease-in-out infinite",
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
            <style>{`
              @keyframes pulse-dot {
                0%, 80%, 100% { opacity: 0.2; transform: scale(0.8); }
                40% { opacity: 1; transform: scale(1); }
              }
            `}</style>
          </div>
        ) : (
          <div className="text-[13px] leading-relaxed text-foreground/85">
            <MarkdownContent content={content} />
            {streaming && (
              <span
                className="inline-block w-0.5 h-[14px] ml-0.5 align-middle"
                style={{
                  background: "#D97757",
                  animation: "blink-cursor 0.8s step-end infinite",
                }}
              />
            )}
            <style>{`
              @keyframes blink-cursor {
                0%, 100% { opacity: 1; }
                50% { opacity: 0; }
              }
            `}</style>
          </div>
        )}
      </div>
    </div>
  );
}

function MarkdownContent({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <>
      {lines.map((line, i) => {
        if (line.startsWith("|")) {
          const cells = line.split("|").filter((_, j, arr) => j > 0 && j < arr.length - 1);
          const isSep = cells.every((c) => /^[-:\s]+$/.test(c));
          if (isSep) return null;
          return (
            <div
              key={i}
              className="flex text-[12px] font-mono"
              style={{ borderBottom: "1px solid rgba(248,248,246,0.06)" }}
            >
              {cells.map((cell, j) => (
                <span
                  key={j}
                  className="flex-1 py-1 px-2 text-foreground/80"
                  dangerouslySetInnerHTML={{ __html: renderInline(cell.trim()) }}
                />
              ))}
            </div>
          );
        }
        if (line.trim() === "") return <div key={i} className="h-2" />;
        return (
          <p
            key={i}
            dangerouslySetInnerHTML={{ __html: renderInline(line) }}
          />
        );
      })}
    </>
  );
}

function renderInline(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong style="color:#F8F8F6;font-weight:600">$1</strong>')
    .replace(/`(.+?)`/g, '<code style="font-family:var(--font-geist-mono),monospace;font-size:11px;background:rgba(248,248,246,0.07);padding:1px 5px;border-radius:3px">$1</code>');
}
