export default function ClientesLoading() {
  return (
    <div className="mx-auto w-full max-w-5xl px-8 pt-10 pb-12 animate-pulse">
      {/* Header skeleton */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex flex-col gap-2">
          <div className="h-2.5 w-20 rounded" style={{ background: "rgba(217,119,87,0.20)" }} />
          <div className="h-8 w-48 rounded" style={{ background: "rgba(248,248,246,0.07)" }} />
          <div className="h-3 w-64 rounded mt-1" style={{ background: "rgba(248,248,246,0.05)" }} />
        </div>
        <div className="h-9 w-32 rounded-lg" style={{ background: "rgba(217,119,87,0.12)" }} />
      </div>

      {/* Search bar */}
      <div className="h-9 w-full max-w-sm rounded-lg mb-8" style={{ background: "rgba(248,248,246,0.05)" }} />

      {/* Cards grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col p-5 gap-4"
            style={{
              background: "#2C2C2A",
              border: "1px solid rgba(248,248,246,0.06)",
              borderRadius: "10px",
              height: "168px",
            }}
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg shrink-0" style={{ background: "rgba(217,119,87,0.10)" }} />
              <div className="flex flex-col gap-1.5 flex-1">
                <div className="h-3.5 w-3/4 rounded" style={{ background: "rgba(248,248,246,0.08)" }} />
                <div className="h-2.5 w-1/2 rounded" style={{ background: "rgba(248,248,246,0.05)" }} />
              </div>
            </div>
            <div className="h-2.5 w-full rounded" style={{ background: "rgba(248,248,246,0.05)" }} />
            <div className="h-2.5 w-4/5 rounded" style={{ background: "rgba(248,248,246,0.04)" }} />
            <div className="flex gap-2 mt-auto">
              <div className="h-5 w-16 rounded-full" style={{ background: "rgba(248,248,246,0.06)" }} />
              <div className="h-5 w-20 rounded-full" style={{ background: "rgba(248,248,246,0.06)" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
