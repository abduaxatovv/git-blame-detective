export default function SuspectList({ authors }) {
  return (
    <div className="space-y-2.5">
      {authors.map((a, i) => (
        <div key={a.name} className="flex items-center gap-3">
          <span className="font-(family-name:--font-mono) text-xs text-[var(--sepia)] w-5">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="font-(family-name:--font-display) text-sm flex-1 truncate">
            {a.name}
          </span>
          <div className="flex-1 max-w-[120px] h-2 bg-[var(--line)] relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0"
              style={{ width: `${a.share}%`, background: "var(--redact)" }}
            />
          </div>
          <span className="font-(family-name:--font-mono) text-xs text-[var(--ink-soft)] w-10 text-right">
            {a.share}%
          </span>
        </div>
      ))}
    </div>
  );
}
