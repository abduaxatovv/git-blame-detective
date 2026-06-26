import VerdictStamp from "./VerdictStamp.jsx";
import ActivityClock from "./ActivityClock.jsx";
import SuspectList from "./SuspectList.jsx";

function StatBlock({ label, value }) {
  return (
    <div className="border-l-2 border-[var(--line)] pl-3">
      <div className="text-[10px] tracking-[0.12em] uppercase text-[var(--sepia)] font-(family-name:--font-mono)">
        {label}
      </div>
      <div className="font-(family-name:--font-display) text-xl mt-0.5">{value}</div>
    </div>
  );
}

export default function Dossier({ data }) {
  return (
    <div className="mt-12 max-w-3xl mx-auto">
      {/* Case header */}
      <div className="border-2 border-[var(--ink)] bg-[var(--paper-raised)] p-6 sm:p-8 relative">
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 text-[10px] font-(family-name:--font-mono) text-[var(--sepia)] tracking-widest">
          ISH №{String(data.sampleSize).padStart(4, "0")}
        </div>

        <div className="text-[11px] tracking-[0.2em] uppercase text-[var(--redact)] font-(family-name:--font-mono) mb-1">
          Tergov dossiyesi
        </div>
        <h2 className="font-(family-name:--font-display) text-2xl sm:text-3xl mb-2 break-words">
          {data.repoName}
        </h2>
        {data.description && (
          <p className="text-sm text-[var(--ink-soft)] mb-6 max-w-lg">
            {data.description}
          </p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <StatBlock label="Yulduzlar" value={data.stars.toLocaleString()} />
          <StatBlock label="Fork" value={data.forks.toLocaleString()} />
          <StatBlock label="Ochiq xato" value={data.openIssues.toLocaleString()} />
          <StatBlock label="Tahlil qilingan" value={`${data.sampleSize} commit`} />
        </div>

        {data.languages.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {data.languages.map((lang) => (
              <span
                key={lang}
                className="text-[11px] font-(family-name:--font-mono) px-2 py-1 border border-[var(--line)] text-[var(--ink-soft)]"
              >
                {lang}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Verdicts */}
      <div className="mt-8">
        <h3 className="font-(family-name:--font-display) text-sm tracking-[0.15em] uppercase text-[var(--ink-soft)] mb-4">
          Aniqlangan xarakter belgilari
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {data.verdicts.map((v) => (
            <VerdictStamp key={v.title} verdict={v} />
          ))}
        </div>
      </div>

      {/* Activity clock */}
      <div className="mt-8 border border-[var(--line)] bg-[var(--paper-raised)] p-6">
        <h3 className="font-(family-name:--font-display) text-sm tracking-[0.15em] uppercase text-[var(--ink-soft)] mb-1">
          Faoliyat vaqti
        </h3>
        <p className="text-xs text-[var(--sepia)] mb-4">
          Eng faol soat — <strong className="text-[var(--redact)]">{data.peakHour}:00</strong>,
          eng faol kun — <strong className="text-[var(--redact)]">{data.peakDay}</strong>
        </p>
        <ActivityClock hourBuckets={data.hourBuckets} peakHour={data.peakHour} />
      </div>

      {/* Suspects */}
      <div className="mt-8 border border-[var(--line)] bg-[var(--paper-raised)] p-6">
        <h3 className="font-(family-name:--font-display) text-sm tracking-[0.15em] uppercase text-[var(--ink-soft)] mb-4">
          Asosiy gumonlanuvchilar
        </h3>
        <SuspectList authors={data.topAuthors} />
      </div>

      {/* Evidence quotes */}
      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        <div className="border border-[var(--line)] bg-[var(--paper-raised)] p-5">
          <div className="text-[10px] tracking-[0.12em] uppercase text-[var(--sepia)] font-(family-name:--font-mono) mb-2">
            Eng uzun izoh — DALIL A
          </div>
          <p className="text-sm font-(family-name:--font-mono) text-[var(--ink-soft)] break-words">
            &ldquo;{data.longestMessage || "—"}&rdquo;
          </p>
        </div>
        <div className="border border-[var(--line)] bg-[var(--paper-raised)] p-5">
          <div className="text-[10px] tracking-[0.12em] uppercase text-[var(--sepia)] font-(family-name:--font-mono) mb-2">
            Eng qisqa izoh — DALIL B
          </div>
          <p className="text-sm font-(family-name:--font-mono) text-[var(--ink-soft)] break-words">
            &ldquo;{data.shortestRealMessage || "—"}&rdquo;
          </p>
        </div>
      </div>

      <p className="text-center text-[11px] text-[var(--sepia)] mt-10 font-(family-name:--font-mono)">
        Ish yopildi — {new Date().toLocaleDateString("uz-UZ")}
      </p>
    </div>
  );
}
