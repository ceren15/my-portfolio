import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ExperiencePage() {
  const items = await prisma.experience.findMany({
    orderBy: { startDate: "desc" },
  });

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10">
      <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
        Timeline görünümü bir sonraki adım. Şimdilik liste halinde.
      </p>

      <div className="mt-6 space-y-4">
        {items.map((e) => (
          <article
            key={e.id}
            className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div className="font-semibold">
                {e.role} • {e.company}
              </div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">
                {e.startDate.toISOString().slice(0, 10)}{" "}
                {e.endDate ? `→ ${e.endDate.toISOString().slice(0, 10)}` : "→ Present"}
              </div>
            </div>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              {e.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

