import { prisma } from "@/lib/db";
import { createComment } from "./actions";

export const dynamic = "force-dynamic";

export default async function CommentsPage() {
  const comments = await prisma.comment
    .findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    })
    .catch(() => []);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Comments</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            Sadece ad-soyad yazarak yorum bırakabilirsin.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <section className="lg:col-span-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <h3 className="text-sm font-semibold">Yorum Yaz</h3>
            <form action={createComment} className="mt-3 space-y-3">
              <input
                name="fullName"
                required
                minLength={2}
                maxLength={60}
                placeholder="Ad Soyad"
                className="h-10 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm outline-none ring-violet-500 focus:ring-2 dark:border-white/10 dark:bg-black"
              />
              <textarea
                name="message"
                required
                minLength={2}
                maxLength={500}
                placeholder="Yorumunu yaz..."
                className="min-h-28 w-full resize-none rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none ring-violet-500 focus:ring-2 dark:border-white/10 dark:bg-black"
              />
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-700"
              >
                Gönder
              </button>
            </form>
          </div>
        </section>

        <section className="lg:col-span-3">
          <div className="space-y-3">
            {comments.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-700 shadow-sm dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-200">
                Henüz yorum yok (veya DB henüz hazır değil). İlk yorumu sen
                bırakabilirsin.
              </div>
            ) : null}
            {comments.map((c) => (
              <article
                key={c.id}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-8 w-8 place-items-center rounded-full bg-zinc-200 text-xs font-semibold text-zinc-700 dark:bg-white/10 dark:text-zinc-200">
                    {c.fullName
                      .split(" ")
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((p) => p[0]?.toUpperCase())
                      .join("")}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">
                      {c.fullName}
                    </div>
                    <div className="text-xs text-zinc-600 dark:text-zinc-300">
                      {c.createdAt.toISOString().replace("T", " ").slice(0, 16)}
                    </div>
                  </div>
                </div>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-zinc-700 dark:text-zinc-200">
                  {c.message}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

