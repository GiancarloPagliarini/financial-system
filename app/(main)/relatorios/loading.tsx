export default function RelatoriosLoading() {
  return (
    <div className="mx-auto w-full max-w-4xl px-8 pt-12 pb-12 animate-pulse">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-2">
        <div className="h-2.5 w-24 rounded" style={{ background: "rgba(217,119,87,0.20)" }} />
        <div className="h-9 w-40 rounded" style={{ background: "rgba(248,248,246,0.07)" }} />
        <div className="h-3 w-72 rounded mt-1" style={{ background: "rgba(248,248,246,0.05)" }} />
      </div>

      <div className="h-px mb-8" style={{ background: "rgba(248,248,246,0.06)" }} />

      {/* List */}
      <div className="flex flex-col gap-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-4 p-5"
            style={{
              background: "#2C2C2A",
              border: "1px solid rgba(248,248,246,0.06)",
              borderRadius: "10px",
              height: "72px",
            }}
          >
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 shrink-0 rounded-lg" style={{ background: "rgba(217,119,87,0.10)" }} />
              <div className="flex flex-col gap-1.5">
                <div className="h-3.5 w-36 rounded" style={{ background: "rgba(248,248,246,0.08)" }} />
                <div className="h-2.5 w-48 rounded" style={{ background: "rgba(248,248,246,0.05)" }} />
              </div>
            </div>
            <div className="flex items-center gap-8 shrink-0">
              <div className="flex flex-col gap-1.5 items-end">
                <div className="h-2 w-16 rounded" style={{ background: "rgba(248,248,246,0.05)" }} />
                <div className="h-3 w-24 rounded" style={{ background: "rgba(248,248,246,0.08)" }} />
              </div>
              <div className="flex flex-col gap-1.5 items-end">
                <div className="h-2 w-14 rounded" style={{ background: "rgba(248,248,246,0.05)" }} />
                <div className="h-3 w-20 rounded" style={{ background: "rgba(248,248,246,0.08)" }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
