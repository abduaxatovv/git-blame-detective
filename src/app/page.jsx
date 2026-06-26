"use client";

import { useState } from "react";
import CaseIntake from "@/components/CaseIntake.jsx";
import Dossier from "@/components/Dossier.jsx";

export default function Home() {
  const [dossier, setDossier] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <main className="min-h-screen px-4 sm:px-6 py-16">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 mb-4 text-[11px] tracking-[0.2em] uppercase text-[var(--redact)] font-(family-name:--font-mono)">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--redact)] animate-pulse" />
          Ish ochiq
        </div>
        <h1 className="font-(family-name:--font-display) text-3xl sm:text-5xl leading-tight mb-4">
          Git Blame Detective
        </h1>
        <p className="text-[var(--ink-soft)] max-w-md mx-auto mb-10 leading-relaxed">
          Har bir repozitoriyaning commit tarixi o&apos;z sirini saqlaydi.
          Nomini kiriting — biz tungi kodlovchini, yong&apos;in o&apos;chiruvchini
          va yolg&apos;iz qahramonni topib beramiz.
        </p>

        <CaseIntake onResult={setDossier} onLoadingChange={setLoading} />
      </div>

      {loading && (
        <div className="text-center mt-14 text-sm text-[var(--sepia)] font-(family-name:--font-mono) animate-pulse">
          Dalillar to&apos;planmoqda…
        </div>
      )}

      {dossier && !loading && <Dossier data={dossier} />}

      <footer className="text-center mt-20 text-[11px] text-[var(--sepia)] font-(family-name:--font-mono)">
        Faqat ommaviy GitHub repozitoriyalari · login shart emas
      </footer>
    </main>
  );
}
