export default function RelatorioClienteLoading() {
  return (
    <div className="min-h-full animate-pulse">
      <div className="mx-auto w-full max-w-5xl px-8 py-10">
        {/* Back */}
        <div className="h-3 w-36 rounded mb-8" style={{ background: "rgba(248,248,246,0.06)" }} />

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex flex-col gap-2">
            <div className="h-2.5 w-48 rounded" style={{ background: "rgba(217,119,87,0.20)" }} />
            <div className="h-8 w-64 rounded" style={{ background: "rgba(248,248,246,0.08)" }} />
            <div className="h-3 w-40 rounded mt-0.5" style={{ background: "rgba(248,248,246,0.05)" }} />
          </div>
          <div className="h-9 w-32 rounded-lg" style={{ background: "rgba(217,119,87,0.10)" }} />
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col justify-between p-5"
              style={{
                background: "#2C2C2A",
                border: "1px solid rgba(248,248,246,0.06)",
                borderRadius: "10px",
                height: "100px",
              }}
            >
              <div className="h-2.5 w-3/4 rounded" style={{ background: "rgba(248,248,246,0.06)" }} />
              <div className="h-6 w-2/3 rounded mt-auto" style={{ background: "rgba(248,248,246,0.08)" }} />
              <div className="h-px w-full mt-3" style={{ background: "rgba(217,119,87,0.15)" }} />
            </div>
          ))}
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 mb-4">
          <div
            className="lg:col-span-2 rounded-xl"
            style={{
              background: "#2C2C2A",
              border: "1px solid rgba(248,248,246,0.06)",
              borderRadius: "10px",
              height: "240px",
            }}
          />
          <div
            className="rounded-xl"
            style={{
              background: "#2C2C2A",
              border: "1px solid rgba(248,248,246,0.06)",
              borderRadius: "10px",
              height: "240px",
            }}
          />
        </div>

        {/* Charts row 2 */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {[1, 2].map((i) => (
            <div
              key={i}
              style={{
                background: "#2C2C2A",
                border: "1px solid rgba(248,248,246,0.06)",
                borderRadius: "10px",
                height: "260px",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
