"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BriefcaseBusiness, Eye, EyeOff, Lock, Mail } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<"email" | "password" | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate network latency
    await new Promise((r) => setTimeout(r, 700));

    if (email === "admin@escritorio.com.br" && password === "123456") {
      router.push("/");
    } else {
      setError("E-mail ou senha incorretos. Verifique suas credenciais.");
      setLoading(false);
    }
  }

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-4"
      style={{ background: "#1F1F1E" }}
    >
      {/* Subtle grid texture */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(248,248,246,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(248,248,246,0.025) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Glow behind card */}
      <div
        className="pointer-events-none fixed"
        style={{
          width: "600px",
          height: "400px",
          background: "radial-gradient(ellipse at center, rgba(217,119,87,0.06) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Card */}
      <div
        className="relative w-full"
        style={{ maxWidth: "420px" }}
      >
        {/* Top accent line */}
        <div
          className="absolute -top-px left-8 right-8 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(217,119,87,0.60), transparent)" }}
        />

        <div
          style={{
            background: "#2C2C2A",
            border: "1px solid rgba(248,248,246,0.08)",
            borderRadius: "12px",
            padding: "40px 40px 36px",
          }}
        >
          {/* Brand */}
          <div className="flex items-center gap-3 mb-10">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center"
              style={{
                background: "rgba(217,119,87,0.10)",
                border: "1px solid rgba(217,119,87,0.35)",
                borderRadius: "8px",
              }}
            >
              <BriefcaseBusiness className="h-4 w-4" style={{ color: "#D97757" }} />
            </div>
            <div>
              <p
                className="text-[13px] font-semibold uppercase text-foreground/90"
                style={{ letterSpacing: "0.14em" }}
              >
                Financeiro
              </p>
              <p
                className="text-[10px] uppercase text-muted-foreground/60"
                style={{ letterSpacing: "0.18em" }}
              >
                Sistema
              </p>
            </div>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-[22px] font-semibold text-foreground tracking-tight">
              Bem-vindo de volta
            </h1>
            <p className="mt-1 text-[13px] text-muted-foreground">
              Acesse sua conta para continuar
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground/70" style={{ letterSpacing: "0.14em" }}>
                E-mail
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 pointer-events-none"
                  style={{ color: focused === "email" ? "#D97757" : "rgba(248,248,246,0.25)" }}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  placeholder="seu@escritorio.com.br"
                  required
                  className="w-full pl-9 pr-4 py-2.5 text-[13px] text-foreground outline-none transition-all"
                  style={{
                    background: "rgba(248,248,246,0.04)",
                    border: `1px solid ${focused === "email" ? "rgba(217,119,87,0.50)" : "rgba(248,248,246,0.10)"}`,
                    borderRadius: "8px",
                    boxShadow: focused === "email" ? "0 0 0 3px rgba(217,119,87,0.08)" : "none",
                  }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground/70" style={{ letterSpacing: "0.14em" }}>
                Senha
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 pointer-events-none"
                  style={{ color: focused === "password" ? "#D97757" : "rgba(248,248,246,0.25)" }}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused(null)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-9 pr-10 py-2.5 text-[13px] text-foreground outline-none transition-all"
                  style={{
                    background: "rgba(248,248,246,0.04)",
                    border: `1px solid ${focused === "password" ? "rgba(217,119,87,0.50)" : "rgba(248,248,246,0.10)"}`,
                    borderRadius: "8px",
                    boxShadow: focused === "password" ? "0 0 0 3px rgba(217,119,87,0.08)" : "none",
                    fontFamily: password && !showPassword ? "var(--font-geist-mono), monospace" : "inherit",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: "rgba(248,248,246,0.25)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(248,248,246,0.60)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(248,248,246,0.25)"; }}
                >
                  {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <p className="text-[12px] leading-relaxed" style={{ color: "#f87171" }}>
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-2.5 text-[13px] font-semibold transition-all"
              style={{
                background: loading ? "rgba(217,119,87,0.60)" : "#D97757",
                color: "#1F1F1E",
                borderRadius: "8px",
                border: "none",
                cursor: loading ? "not-allowed" : "pointer",
              }}
              onMouseEnter={(e) => { if (!loading) e.currentTarget.style.background = "rgba(217,119,87,0.85)"; }}
              onMouseLeave={(e) => { if (!loading) e.currentTarget.style.background = "#D97757"; }}
            >
              {loading ? "Verificando..." : "Entrar"}
            </button>

            {/* Forgot password */}
            <div className="text-center mt-1">
              <button
                type="button"
                className="text-[12px] text-muted-foreground/50 transition-colors hover:text-muted-foreground/80"
              >
                Esqueci minha senha
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <p
          className="mt-6 text-center text-[11px] text-muted-foreground/35"
          style={{ fontFamily: "var(--font-geist-mono), monospace", letterSpacing: "0.04em" }}
        >
          Acesso restrito
        </p>
      </div>
    </div>
  );
}
