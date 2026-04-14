"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users,
  MessageSquare,
  BarChart2,
  Settings,
  BriefcaseBusiness,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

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
      <div className="px-4 py-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-7 w-7 rounded-sm">
            <AvatarFallback className="rounded-sm text-[11px] font-semibold bg-transparent text-sidebar-foreground/70">
              GP
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-medium text-sidebar-foreground/95">
              Giancarlo P.
            </p>
            <p className="text-[10px] text-sidebar-foreground/60 uppercase tracking-widest" style={{ letterSpacing: "0.12em" }}>
              Administrador
            </p>
          </div>
        </div>
      </div>

      {/* Subtle gold bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(217,119,87,0.20)] to-transparent" />
    </aside>
  );
}
