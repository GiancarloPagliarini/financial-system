export default function ConversaLoading() {
  return (
    <div className="mx-auto w-full max-w-3xl px-8 py-10 animate-pulse">
      <div className="h-3 w-36 rounded mb-8" style={{ background: "rgba(248,248,246,0.06)" }} />

      <div className="mb-8 flex flex-col gap-2">
        <div className="h-2.5 w-32 rounded" style={{ background: "rgba(217,119,87,0.20)" }} />
        <div className="h-7 w-3/4 rounded" style={{ background: "rgba(248,248,246,0.08)" }} />
      </div>

      <div className="h-px mb-8" style={{ background: "rgba(248,248,246,0.06)" }} />

      <div className="flex flex-col gap-6">
        {/* user */}
        <div className="flex items-start gap-3 justify-end">
          <div className="max-w-[78%] h-16 rounded-xl" style={{ background: "rgba(217,119,87,0.08)", flex: 1 }} />
          <div className="h-8 w-8 rounded-lg shrink-0" style={{ background: "rgba(217,119,87,0.10)" }} />
        </div>
        {/* assistant */}
        <div className="flex items-start gap-3">
          <div className="h-8 w-8 rounded-lg shrink-0" style={{ background: "rgba(248,248,246,0.06)" }} />
          <div className="flex-1 h-32 rounded-xl" style={{ background: "#2C2C2A", border: "1px solid rgba(248,248,246,0.06)" }} />
        </div>
        {/* user */}
        <div className="flex items-start gap-3 justify-end">
          <div className="max-w-[60%] h-12 rounded-xl" style={{ background: "rgba(217,119,87,0.08)", flex: "0 0 60%" }} />
          <div className="h-8 w-8 rounded-lg shrink-0" style={{ background: "rgba(217,119,87,0.10)" }} />
        </div>
        {/* assistant */}
        <div className="flex items-start gap-3">
          <div className="h-8 w-8 rounded-lg shrink-0" style={{ background: "rgba(248,248,246,0.06)" }} />
          <div className="flex-1 h-48 rounded-xl" style={{ background: "#2C2C2A", border: "1px solid rgba(248,248,246,0.06)" }} />
        </div>
      </div>
    </div>
  );
}
