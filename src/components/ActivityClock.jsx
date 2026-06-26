export default function ActivityClock({ hourBuckets, peakHour }) {
  const max = Math.max(...hourBuckets, 1);

  return (
    <div>
      <div className="flex items-end gap-[3px] h-20">
        {hourBuckets.map((count, hour) => {
          const heightPct = Math.max((count / max) * 100, 3);
          const isPeak = hour === peakHour;
          const isNight = hour >= 0 && hour < 5;
          return (
            <div
              key={hour}
              className="flex-1 flex flex-col items-center justify-end h-full group relative"
            >
              <div
                className="w-full transition-all"
                style={{
                  height: `${heightPct}%`,
                  background: isPeak
                    ? "var(--redact)"
                    : isNight
                      ? "var(--sepia)"
                      : "var(--closed)",
                  opacity: isPeak ? 1 : 0.55,
                }}
                title={`${hour}:00 — ${count} commit`}
              />
            </div>
          );
        })}
      </div>
      <div className="flex justify-between mt-1.5 text-[10px] text-[var(--sepia)] font-(family-name:--font-mono)">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>23:00</span>
      </div>
    </div>
  );
}
