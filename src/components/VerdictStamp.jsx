const SEVERITY_STYLES = {
  high: { border: "var(--redact)", stamp: "AYBDOR", color: "var(--redact)" },
  medium: { border: "var(--sepia)", stamp: "SHUBHALI", color: "var(--sepia)" },
  low: { border: "var(--closed)", stamp: "TOZA", color: "var(--closed)" },
};

export default function VerdictStamp({ verdict }) {
  const style = SEVERITY_STYLES[verdict.severity] || SEVERITY_STYLES.medium;

  return (
    <div
      className="relative p-5 bg-[var(--paper-raised)] border-2"
      style={{ borderColor: style.border }}
    >
      <div
        className="absolute -top-3 -right-2 px-2 py-0.5 text-[10px] tracking-[0.15em] rotate-[-6deg] font-(family-name:--font-mono) font-bold"
        style={{
          color: style.color,
          border: `1.5px solid ${style.color}`,
          background: "var(--paper)",
        }}
      >
        {style.stamp}
      </div>
      <h3 className="font-(family-name:--font-display) text-lg mb-2 pr-4">
        {verdict.title}
      </h3>
      <p className="text-sm leading-relaxed text-[var(--ink-soft)]">
        {verdict.detail}
      </p>
    </div>
  );
}
