"use client";

import { useState } from "react";
import { User, Bell, Shield, Building2 } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Tab = "perfil" | "notificacoes" | "seguranca" | "escritorio";

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "perfil",        label: "Perfil",        icon: User },
  { id: "notificacoes",  label: "Notificações",  icon: Bell },
  { id: "seguranca",     label: "Segurança",     icon: Shield },
  { id: "escritorio",    label: "Escritório",    icon: Building2 },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState<Tab>("perfil");

  return (
    <div className="mx-auto w-full max-w-5xl px-8 pt-12 pb-16">
      {/* Header */}
      <div className="mb-8">
        <p
          className="text-[10px] font-semibold uppercase tracking-widest mb-1.5"
          style={{ color: "#D97757", letterSpacing: "0.20em" }}
        >
          Sistema
        </p>
        <h1 className="text-4xl font-semibold text-foreground tracking-tight">Configurações</h1>
        <p className="mt-2 text-[13px] text-muted-foreground">
          Gerencie seu perfil, preferências e dados do escritório
        </p>
      </div>

      <div className="h-px mb-8" style={{ background: "rgba(248,248,246,0.08)" }} />

      <div className="flex gap-8">
        {/* Sidebar nav */}
        <nav className="flex w-48 shrink-0 flex-col gap-0.5">
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all text-left w-full"
                style={{
                  background: active ? "rgba(217,119,87,0.10)" : "transparent",
                  color: active ? "#D97757" : "rgba(248,248,246,0.60)",
                  border: active ? "1px solid rgba(217,119,87,0.20)" : "1px solid transparent",
                }}
                onMouseEnter={(e) => {
                  if (!active) e.currentTarget.style.color = "rgba(248,248,246,0.85)";
                }}
                onMouseLeave={(e) => {
                  if (!active) e.currentTarget.style.color = "rgba(248,248,246,0.60)";
                }}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </button>
            );
          })}
        </nav>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {activeTab === "perfil"       && <PerfilTab />}
          {activeTab === "notificacoes" && <NotificacoesTab />}
          {activeTab === "seguranca"    && <SegurancaTab />}
          {activeTab === "escritorio"   && <EscritorioTab />}
        </div>
      </div>
    </div>
  );
}

// ─── Shared components ────────────────────────────────────────────────────────

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div
      className="mb-4"
      style={{
        background: "#2C2C2A",
        border: "1px solid rgba(248,248,246,0.08)",
        borderRadius: "10px",
        overflow: "hidden",
      }}
    >
      <div className="px-6 py-4" style={{ borderBottom: "1px solid rgba(248,248,246,0.06)" }}>
        <p className="text-[13px] font-semibold text-foreground">{title}</p>
        {description && <p className="text-[12px] text-muted-foreground mt-0.5">{description}</p>}
      </div>
      <div className="px-6 py-5 flex flex-col gap-5">{children}</div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-6">
      <div className="min-w-0">
        <p className="text-[13px] text-foreground/90">{label}</p>
        {hint && <p className="text-[11px] text-muted-foreground/70 mt-0.5">{hint}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function Input({ defaultValue, placeholder, type = "text", width = "w-56" }: { defaultValue?: string; placeholder?: string; type?: string; width?: string }) {
  return (
    <input
      type={type}
      defaultValue={defaultValue}
      placeholder={placeholder}
      className={`${width} px-3 py-2 text-[13px] text-foreground/90 outline-none transition-all`}
      style={{
        background: "rgba(248,248,246,0.05)",
        border: "1px solid rgba(248,248,246,0.10)",
        borderRadius: "8px",
      }}
      onFocus={(e) => {
        e.currentTarget.style.borderColor = "rgba(217,119,87,0.50)";
        e.currentTarget.style.boxShadow = "0 0 0 3px rgba(217,119,87,0.08)";
      }}
      onBlur={(e) => {
        e.currentTarget.style.borderColor = "rgba(248,248,246,0.10)";
        e.currentTarget.style.boxShadow = "none";
      }}
    />
  );
}

function Toggle({ defaultChecked = false }: { defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <button
      onClick={() => setOn(!on)}
      className="relative flex h-5 w-9 shrink-0 items-center rounded-full transition-all duration-200"
      style={{
        background: on ? "#D97757" : "rgba(248,248,246,0.12)",
        border: on ? "1px solid rgba(217,119,87,0.60)" : "1px solid rgba(248,248,246,0.14)",
      }}
    >
      <span
        className="absolute h-3.5 w-3.5 rounded-full transition-all duration-200"
        style={{
          background: on ? "#1F1F1E" : "rgba(248,248,246,0.50)",
          left: on ? "calc(100% - 18px)" : "2px",
        }}
      />
    </button>
  );
}

function SaveButton() {
  return (
    <div className="flex justify-end mt-2">
      <button
        className="px-5 py-2 text-[12px] font-semibold rounded-lg transition-all"
        style={{ background: "#D97757", color: "#1F1F1E", border: "1px solid transparent" }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(217,119,87,0.85)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "#D97757"; }}
      >
        Salvar alterações
      </button>
    </div>
  );
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────

function PerfilTab() {
  return (
    <>
      <Section title="Informações pessoais" description="Dados exibidos na plataforma e nos relatórios">
        <Field label="Nome completo">
          <Input defaultValue="Giancarlo Pagliarini" />
        </Field>
        <Field label="E-mail profissional">
          <Input defaultValue="giancarlo@escritorio.com.br" type="email" />
        </Field>
        <Field label="Telefone" hint="Usado para autenticação de dois fatores">
          <Input defaultValue="+55 11 99999-0000" />
        </Field>
        <Field label="Cargo">
          <Input defaultValue="Sócio-Diretor" />
        </Field>
      </Section>

      <Section title="Preferências de exibição">
        <Field label="Idioma da interface">
          <select
            className="w-40 px-3 py-2 text-[13px] text-foreground/90 outline-none"
            style={{
              background: "rgba(248,248,246,0.05)",
              border: "1px solid rgba(248,248,246,0.10)",
              borderRadius: "8px",
            }}
            defaultValue="pt-BR"
          >
            <option value="pt-BR">Português (BR)</option>
            <option value="en">English</option>
          </select>
        </Field>
        <Field label="Formato de data">
          <select
            className="w-40 px-3 py-2 text-[13px] text-foreground/90 outline-none"
            style={{
              background: "rgba(248,248,246,0.05)",
              border: "1px solid rgba(248,248,246,0.10)",
              borderRadius: "8px",
            }}
            defaultValue="dd/mm/yyyy"
          >
            <option value="dd/mm/yyyy">DD/MM/AAAA</option>
            <option value="mm/dd/yyyy">MM/DD/AAAA</option>
          </select>
        </Field>
        <Field label="Moeda padrão">
          <select
            className="w-40 px-3 py-2 text-[13px] text-foreground/90 outline-none"
            style={{
              background: "rgba(248,248,246,0.05)",
              border: "1px solid rgba(248,248,246,0.10)",
              borderRadius: "8px",
            }}
            defaultValue="BRL"
          >
            <option value="BRL">Real (BRL)</option>
            <option value="USD">Dólar (USD)</option>
          </select>
        </Field>
      </Section>

      <SaveButton />
    </>
  );
}

function NotificacoesTab() {
  return (
    <>
      <Section title="E-mail" description="Escolha quais alertas deseja receber por e-mail">
        <Field label="Novo documento enviado por cliente" hint="Quando um cliente faz upload de arquivo">
          <Toggle defaultChecked={true} />
        </Field>
        <Field label="Relatório mensal gerado" hint="Disponível todo dia 5 do mês">
          <Toggle defaultChecked={true} />
        </Field>
        <Field label="Resumo semanal de clientes" hint="Todo domingo às 08h">
          <Toggle defaultChecked={false} />
        </Field>
        <Field label="Alertas de inadimplência" hint="Quando cliente ultrapassa 30 dias em atraso">
          <Toggle defaultChecked={true} />
        </Field>
        <Field label="Atualizações da plataforma" hint="Novas funcionalidades e melhorias">
          <Toggle defaultChecked={false} />
        </Field>
      </Section>

      <Section title="Sistema" description="Notificações dentro da plataforma">
        <Field label="Alertas de prazo fiscal" hint="DCTF, EFD, obrigações acessórias">
          <Toggle defaultChecked={true} />
        </Field>
        <Field label="Atividade de clientes" hint="Acesso e interações na plataforma">
          <Toggle defaultChecked={true} />
        </Field>
        <Field label="Sugestões do assistente de IA" hint="Análises proativas sobre os seus clientes">
          <Toggle defaultChecked={false} />
        </Field>
      </Section>

      <SaveButton />
    </>
  );
}

function SegurancaTab() {
  return (
    <>
      <Section title="Senha" description="Recomendamos trocar a senha a cada 90 dias">
        <Field label="Senha atual">
          <Input type="password" placeholder="••••••••" />
        </Field>
        <Field label="Nova senha">
          <Input type="password" placeholder="••••••••" />
        </Field>
        <Field label="Confirmar nova senha">
          <Input type="password" placeholder="••••••••" />
        </Field>
      </Section>

      <Section title="Autenticação de dois fatores" description="Adicione uma camada extra de segurança à sua conta">
        <Field label="Autenticador (TOTP)" hint="Google Authenticator, Authy ou similar">
          <span
            className="px-2.5 py-1 text-[11px] font-semibold rounded-full"
            style={{ background: "rgba(74,222,128,0.12)", color: "#4ade80", border: "1px solid rgba(74,222,128,0.25)" }}
          >
            Ativo
          </span>
        </Field>
        <Field label="SMS de backup" hint="+55 11 99999-0000">
          <Toggle defaultChecked={false} />
        </Field>
      </Section>

      <Section title="Sessões ativas">
        {[
          { device: "Chrome · macOS", location: "São Paulo, BR", current: true,  lastSeen: "Agora" },
          { device: "Safari · iPhone 15", location: "São Paulo, BR", current: false, lastSeen: "há 2 horas" },
          { device: "Chrome · Windows", location: "Campinas, BR", current: false, lastSeen: "há 3 dias" },
        ].map((s, i) => (
          <div key={i} className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[13px] text-foreground/90 flex items-center gap-2">
                {s.device}
                {s.current && (
                  <span
                    className="text-[10px] px-1.5 py-0.5 rounded"
                    style={{ background: "rgba(217,119,87,0.12)", color: "#D97757" }}
                  >
                    Esta sessão
                  </span>
                )}
              </p>
              <p className="text-[11px] text-muted-foreground/60 mt-0.5">{s.location} · {s.lastSeen}</p>
            </div>
            {!s.current && (
              <button
                className="text-[11px] text-muted-foreground/50 hover:text-red-400 transition-colors"
              >
                Encerrar
              </button>
            )}
          </div>
        ))}
      </Section>

      <SaveButton />
    </>
  );
}

function EscritorioTab() {
  return (
    <>
      <Section title="Dados do escritório" description="Informações exibidas nos relatórios e documentos gerados">
        <Field label="Razão social">
          <Input defaultValue="Pagliarini & Associados Ltda" width="w-64" />
        </Field>
        <Field label="CNPJ">
          <Input defaultValue="12.345.678/0001-99" />
        </Field>
        <Field label="CRC">
          <Input defaultValue="SP-123456/O-8" />
        </Field>
        <Field label="Endereço">
          <Input defaultValue="Av. Paulista, 1000 · São Paulo" width="w-64" />
        </Field>
        <Field label="Site">
          <Input defaultValue="www.pagliarini.com.br" />
        </Field>
      </Section>

      <Section title="Assinatura dos relatórios" description="Texto exibido no rodapé de relatórios exportados">
        <textarea
          defaultValue={"Pagliarini & Associados · CRC SP-123456/O-8\nEste relatório é de uso exclusivo do cliente destinatário e não substitui assessoria jurídica ou tributária individualizada."}
          rows={3}
          className="w-full px-3 py-2.5 text-[12px] text-foreground/80 leading-relaxed outline-none resize-none"
          style={{
            background: "rgba(248,248,246,0.04)",
            border: "1px solid rgba(248,248,246,0.10)",
            borderRadius: "8px",
            fontFamily: "var(--font-geist-mono), monospace",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "rgba(217,119,87,0.50)";
            e.currentTarget.style.boxShadow = "0 0 0 3px rgba(217,119,87,0.08)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "rgba(248,248,246,0.10)";
            e.currentTarget.style.boxShadow = "none";
          }}
        />
      </Section>

      <Section title="Integrações" description="Conecte ferramentas externas ao sistema">
        {[
          { name: "Domínio Contábil", hint: "Importação automática de balancetes", connected: true },
          { name: "Conta Azul",       hint: "Sincronização de fluxo de caixa",    connected: false },
          { name: "Omie",             hint: "Importação de NF-e e faturamento",    connected: false },
          { name: "Receita Federal",  hint: "Consulta de situação fiscal (eCAC)",  connected: true },
        ].map((it, i) => (
          <Field key={i} label={it.name} hint={it.hint}>
            <button
              className="text-[12px] px-3 py-1.5 rounded-lg transition-all font-medium"
              style={{
                background: it.connected ? "rgba(74,222,128,0.08)" : "rgba(248,248,246,0.06)",
                border: it.connected ? "1px solid rgba(74,222,128,0.20)" : "1px solid rgba(248,248,246,0.10)",
                color: it.connected ? "#4ade80" : "rgba(248,248,246,0.60)",
              }}
            >
              {it.connected ? "Conectado" : "Conectar"}
            </button>
          </Field>
        ))}
      </Section>

      <SaveButton />
    </>
  );
}
