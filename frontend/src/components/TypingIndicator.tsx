export function TypingIndicator() {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      {/* Agent avatar mini */}
      <div className="avatar placeholder">
        <div className="bg-primary text-primary-content rounded-full w-8 h-8 text-xs flex items-center justify-center font-bold select-none">
          AI
        </div>
      </div>

      {/* Bubble with bouncing dots */}
      <div
        className="glass rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5"
        style={{ minWidth: "60px" }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="inline-block rounded-full bg-base-content"
            style={{
              width: "7px",
              height: "7px",
              opacity: 0.4,
              animation: `bounce-dot 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
