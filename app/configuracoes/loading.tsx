export default function ConfiguracoesLoading() {
  return (
    <div className="mx-auto w-full max-w-5xl px-8 pt-12 pb-16 animate-pulse">
      <div className="mb-8 flex flex-col gap-2">
        <div className="h-2.5 w-16 rounded" style={{ background: "rgba(217,119,87,0.20)" }} />
        <div className="h-9 w-48 rounded" style={{ background: "rgba(248,248,246,0.07)" }} />
        <div className="h-3 w-72 rounded mt-1" style={{ background: "rgba(248,248,246,0.05)" }} />
      </div>

      <div className="h-px mb-8" style={{ background: "rgba(248,248,246,0.06)" }} />

      <div className="flex gap-8">
        {/* Nav skeleton */}
        <div className="flex w-48 shrink-0 flex-col gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-10 rounded-lg" style={{ background: "rgba(248,248,246,0.05)" }} />
          ))}
        </div>

        {/* Content skeleton */}
        <div className="flex-1 flex flex-col gap-4">
          {[160, 120].map((h, i) => (
            <div
              key={i}
              style={{
                background: "#2C2C2A",
                border: "1px solid rgba(248,248,246,0.06)",
                borderRadius: "10px",
                height: `${h}px`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
