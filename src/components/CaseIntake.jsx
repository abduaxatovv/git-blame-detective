"use client";

import { useState } from "react";

const EXAMPLES = ["vercel/next.js", "facebook/react", "torvalds/linux"];

export default function CaseIntake({ onResult, onLoadingChange }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function openCase(repoInput) {
    const value = repoInput ?? input;
    if (!value.trim()) return;

    setLoading(true);
    onLoadingChange?.(true);
    setError(null);

    try {
      const res = await fetch("/api/investigate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repo: value }),
      });
      const json = await res.json();

      if (!res.ok) {
        setError(json.error || "Tergov muvaffaqiyatsiz tugadi.");
        onResult?.(null);
      } else {
        onResult?.(json.dossier);
      }
    } catch {
      setError("Tarmoqqa ulanishda xato yuz berdi.");
      onResult?.(null);
    } finally {
      setLoading(false);
      onLoadingChange?.(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          openCase();
        }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="masalan: vercel/next.js"
          className="flex-1 px-4 py-3 bg-[var(--paper-raised)] border-2 border-[var(--ink)] font-(family-name:--font-mono) text-sm placeholder:text-[var(--sepia)] focus:outline-none"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-[var(--ink)] text-[var(--paper)] font-(family-name:--font-display) text-sm tracking-wide disabled:opacity-50 hover:bg-[var(--redact)] transition-colors"
        >
          {loading ? "Tergov qilinmoqda…" : "Ishni och"}
        </button>
      </form>

      {error && (
        <p className="mt-3 text-sm text-[var(--redact)] font-(family-name:--font-mono)">
          {error}
        </p>
      )}

      <div className="mt-4 flex items-center gap-2 flex-wrap text-xs text-[var(--sepia)]">
        <span className="font-(family-name:--font-mono)">Misol uchun:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => {
              setInput(ex);
              openCase(ex);
            }}
            className="font-(family-name:--font-mono) underline hover:text-[var(--redact)] disabled:opacity-50"
            disabled={loading}
          >
            {ex}
          </button>
        ))}
      </div>
    </div>
  );
}
