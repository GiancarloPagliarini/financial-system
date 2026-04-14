"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Users,
  MessageSquare,
  BarChart2,
  Settings,
  BriefcaseBusiness,
  LogOut,
  ChevronUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function UserMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative px-4 py-4">
      {/* Popover */}
      {open && (
        <div
          className="absolute bottom-full left-3 right-3 mb-2 overflow-hidden"
          style={{
            background: "#2C2C2A",
            border: "1px solid rgba(248,248,246,0.10)",
            borderRadius: "10px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.40)",
          }}
        >
          {/* User info header */}
          <div
            className="px-4 py-3"
            style={{ borderBottom: "1px solid rgba(248,248,246,0.07)" }}
          >
            <p className="text-[12px] font-semibold text-foreground/90">Giancarlo P.</p>
            <p
              className="text-[11px] text-muted-foreground/55 mt-0.5"
              style={{ fontFamily: "var(--font-geist-mono), monospace" }}
            >
              admin@escritorio.com.br
            </p>
          </div>

          {/* Actions */}
          <div className="p-1.5 flex flex-col gap-0.5">
            <button
              onClick={() => { setOpen(false); router.push("/configuracoes"); }}
              className="flex w-full items-center gap-2.5 px-3 py-2 text-[12px] text-foreground/80 rounded-lg transition-all text-left"
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(248,248,246,0.06)"; e.currentTarget.style.color = "#F8F8F6"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = ""; }}
            >
              <Settings className="h-3.5 w-3.5 shrink-0" style={{ color: "#9A9A95" }} />
              Configurações
            </button>

            <div className="my-1 h-px" style={{ background: "rgba(248,248,246,0.06)" }} />

            <button
              onClick={() => { setOpen(false); router.push("/login"); }}
              className="flex w-full items-center gap-2.5 px-3 py-2 text-[12px] rounded-lg transition-all text-left"
              style={{ color: "rgba(248,78,78,0.80)" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(248,78,78,0.07)"; e.currentTarget.style.color = "#f87171"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(248,78,78,0.80)"; }}
            >
              <LogOut className="h-3.5 w-3.5 shrink-0" />
              Sair
            </button>
          </div>
        </div>
      )}

      {/* Trigger */}
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 rounded-lg px-2 py-2 transition-all"
        style={{
          background: open ? "rgba(248,248,246,0.05)" : "transparent",
        }}
        onMouseEnter={(e) => { if (!open) e.currentTarget.style.background = "rgba(248,248,246,0.04)"; }}
        onMouseLeave={(e) => { if (!open) e.currentTarget.style.background = "transparent"; }}
      >
        <Avatar className="h-7 w-7 rounded-sm shrink-0">
          <AvatarFallback className="rounded-sm text-[11px] font-semibold bg-transparent text-sidebar-foreground/70">
            GP
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1 text-left">
          <p className="truncate text-[12px] font-medium text-sidebar-foreground/95">
            Giancarlo P.
          </p>
          <p className="text-[10px] text-sidebar-foreground/60 uppercase tracking-widest" style={{ letterSpacing: "0.12em" }}>
            Administrador
          </p>
        </div>
        <ChevronUp
          className="h-3.5 w-3.5 shrink-0 transition-transform text-sidebar-foreground/40"
          style={{ transform: open ? "rotate(0deg)" : "rotate(180deg)" }}
        />
      </button>
    </div>
  );
}

const navItems = [
  { label: "Clientes", href: "/", icon: Users },
  { label: "Conversas", href: "/conversas", icon: MessageSquare },
  { label: "Relatórios", href: "/relatorios", icon: BarChart2 },
  { label: "Configurações", href: "/configuracoes", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="relative flex h-full w-56 shrink-0 flex-col border-r border-sidebar-border bg-sidebar">

      {/* Subtle gold top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(217,119,87,0.40)] to-transparent" />

      {/* Logo / brand */}
      <div className="flex items-center gap-3 px-5 py-6">
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center"
          style={{
            background: "rgba(217,119,87,0.10)",
            border: "1px solid rgba(217,119,87,0.35)",
            borderRadius: "2px",
          }}
        >
          <BriefcaseBusiness className="h-4 w-4 text-gold" style={{ color: "#D97757" }} />
        </div>
        <div>
          <p className="text-[13px] font-semibold tracking-widest uppercase text-sidebar-foreground/90" style={{ letterSpacing: "0.12em" }}>
            Financeiro
          </p>
          <p className="text-[10px] tracking-widest text-sidebar-foreground/60 uppercase" style={{ letterSpacing: "0.15em" }}>
            Sistema
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-5 mb-4 h-px bg-sidebar-border" />

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-0.5 px-3">
        <p className="mb-2 px-2 text-[10px] uppercase tracking-widest text-sidebar-foreground/50" style={{ letterSpacing: "0.18em" }}>
          Navegação
        </p>
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "group relative flex items-center gap-3 px-3 py-2.5 text-[13px] font-medium transition-all duration-150",
                isActive
                  ? "text-sidebar-foreground"
                  : "text-sidebar-foreground/75 hover:text-sidebar-foreground/95"
              )}
            >
              {/* Active left indicator */}
              {isActive && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[2px] rounded-r"
                  style={{ background: "#D97757" }}
                />
              )}
              {/* Active background */}
              {isActive && (
                <span
                  className="absolute inset-0"
                  style={{
                    background: "rgba(217,119,87,0.07)",
                    borderRadius: "2px",
                  }}
                />
              )}
              <Icon
                className={cn("relative h-4 w-4 shrink-0 transition-colors", isActive ? "" : "opacity-50 group-hover:opacity-75")}
                style={isActive ? { color: "#D97757" } : undefined}
              />
              <span className="relative">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom divider */}
      <div className="mx-5 mt-4 h-px bg-sidebar-border" />

      {/* User profile */}
      <UserMenu />

      {/* Subtle gold bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(217,119,87,0.20)] to-transparent" />
    </aside>
  );
}
