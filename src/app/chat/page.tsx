"use client";

import { useState } from "react";

export default function ChatPage() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setAnswer(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const text = await res.text();
      const json = text ? JSON.parse(text) : null;
      if (!res.ok) throw new Error(json?.error ?? text ?? "Request failed");
      setAnswer(json?.text ?? "");
    } catch (err: any) {
      setError(err?.message ?? "Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <h2 className="text-2xl font-semibold tracking-tight">Chatbot</h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
        Bu sayfa AI entegrasyonu için hazır iskelet. API key ekleyince çalışır.
      </p>

      <form
        onSubmit={onSubmit}
        className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950"
      >
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Bana projelerim hakkında soru sor..."
          className="min-h-28 w-full resize-none rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none ring-violet-500 focus:ring-2 dark:border-white/10 dark:bg-black"
          maxLength={2000}
          required
        />
        <div className="mt-3 flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
          >
            {loading ? "Gönderiliyor..." : "Gönder"}
          </button>
          {error ? (
            <span className="text-sm text-red-600">{error}</span>
          ) : null}
        </div>
      </form>

      {answer ? (
        <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5 text-sm leading-6 shadow-sm dark:border-white/10 dark:bg-zinc-950">
          <div className="font-semibold">Yanıt</div>
          <p className="mt-2 whitespace-pre-wrap text-zinc-700 dark:text-zinc-200">
            {answer}
          </p>
        </div>
      ) : null}
    </div>
  );
}

