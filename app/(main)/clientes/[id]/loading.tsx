export default function ClienteDetailLoading() {
  return (
    <div className="flex flex-1 gap-6 px-8 py-8 animate-pulse">
      {/* Main area */}
      <div className="flex flex-1 flex-col gap-6 min-w-0">
        {/* Back */}
        <div className="h-3 w-32 rounded" style={{ background: "rgba(248,248,246,0.06)" }} />

        {/* Status + title */}
        <div className="flex flex-col gap-3">
          <div className="h-5 w-16 rounded-full" style={{ background: "rgba(217,119,87,0.15)" }} />
          <div className="h-9 w-56 rounded" style={{ background: "rgba(248,248,246,0.08)" }} />
          <div className="h-3 w-80 rounded" style={{ background: "rgba(248,248,246,0.05)" }} />
        </div>

        <div className="h-px w-full" style={{ background: "rgba(248,248,246,0.06)" }} />

        {/* Chat input skeleton */}
        <div className="flex flex-col gap-2 mt-2">
          <div className="h-3 w-28 rounded" style={{ background: "rgba(248,248,246,0.05)" }} />
          <div
            className="w-full rounded-xl"
            style={{
              height: "128px",
              background: "#2C2C2A",
              border: "1px solid rgba(248,248,246,0.07)",
              borderRadius: "10px",
            }}
          />
        </div>

        {/* Conversations */}
        <div className="flex flex-col gap-3 mt-2">
          <div className="h-3 w-36 rounded" style={{ background: "rgba(248,248,246,0.05)" }} />
          {[1, 2].map((i) => (
            <div
              key={i}
              className="flex flex-col gap-2 p-4"
              style={{
                background: "#2C2C2A",
                border: "1px solid rgba(248,248,246,0.06)",
                borderRadius: "10px",
                height: "68px",
              }}
            >
              <div className="h-3 w-2/3 rounded" style={{ background: "rgba(248,248,246,0.08)" }} />
              <div className="h-2.5 w-24 rounded" style={{ background: "rgba(248,248,246,0.05)" }} />
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex w-72 shrink-0 flex-col gap-3">
        {[120, 200, 60].map((h, i) => (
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
  );
}
