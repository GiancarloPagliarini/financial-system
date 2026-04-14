export default function ConversasLoading() {
  return (
    <div className="mx-auto w-full max-w-3xl px-8 pt-12 pb-12 animate-pulse">
      <div className="mb-8 flex flex-col gap-2">
        <div className="h-2.5 w-20 rounded" style={{ background: "rgba(217,119,87,0.20)" }} />
        <div className="h-9 w-40 rounded" style={{ background: "rgba(248,248,246,0.07)" }} />
        <div className="h-3 w-64 rounded mt-1" style={{ background: "rgba(248,248,246,0.05)" }} />
      </div>

      <div className="h-px mb-8" style={{ background: "rgba(248,248,246,0.06)" }} />

      <div className="flex flex-col gap-8">
        {[3, 2, 1].map((count, gi) => (
          <div key={gi}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-7 w-7 rounded-lg shrink-0" style={{ background: "rgba(217,119,87,0.10)" }} />
              <div className="h-3 w-28 rounded" style={{ background: "rgba(248,248,246,0.07)" }} />
            </div>
            <div style={{ border: "1px solid rgba(248,248,246,0.06)", borderRadius: "10px", overflow: "hidden" }}>
              {Array.from({ length: count }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-5 py-4"
                  style={{
                    background: "#2C2C2A",
                    borderBottom: i < count - 1 ? "1px solid rgba(248,248,246,0.05)" : "none",
                  }}
                >
                  <div className="h-3.5 w-3.5 rounded shrink-0" style={{ background: "rgba(217,119,87,0.15)" }} />
                  <div className="h-3 flex-1 rounded" style={{ background: "rgba(248,248,246,0.07)" }} />
                  <div className="h-2.5 w-16 rounded shrink-0" style={{ background: "rgba(248,248,246,0.05)" }} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
