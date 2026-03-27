import { HeroCanvas } from "@/components/hero/HeroCanvas";
import { portfolio } from "@/content/portfolio";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="space-y-16">
        <section id="home" className="scroll-mt-24">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="space-y-4">
              <p className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-200">
                React • Next.js • Tailwind • Prisma • Postgres • Three.js • AI
              </p>
              <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                {portfolio.fullName}
              </h1>
              <div className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                {portfolio.title}
                {portfolio.location ? ` • ${portfolio.location}` : ""}
              </div>
              <p className="text-base leading-7 text-zinc-600 dark:text-zinc-300">
                {portfolio.summary}
              </p>
              <div className="flex flex-wrap gap-3 text-sm">
                <a
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-violet-600 px-4 font-semibold text-white hover:bg-violet-700"
                  href="/comments"
                >
                  Yorum bırak
                </a>
                <a
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 font-semibold hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-950 dark:hover:bg-white/5"
                  href="/chat"
                >
                  Chatbot
                </a>
              </div>
            </div>
            <HeroCanvas />
          </div>
        </section>

        <section id="expertise" className="scroll-mt-24">
          <div className="text-xs font-semibold text-zinc-500">// expertise</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            My Expertise
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {portfolio.expertise.map((e) => (
              <article
                key={e.title}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950"
              >
                <div className="text-sm font-semibold">{e.title}</div>
                <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-300">
                  {e.subtitle}
                </div>
                <ul className="mt-3 space-y-1 text-sm text-zinc-700 dark:text-zinc-200">
                  {e.bullets.map((b) => (
                    <li key={b}>- {b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="scroll-mt-24">
          <div className="text-xs font-semibold text-zinc-500">// work</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">My Work</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            Featured + filtrelenebilir proje grid’i bir sonraki adım. Şimdilik
            içerikleri `src/content/portfolio.ts` üzerinden yönetiyoruz.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {portfolio.projects.map((p) => (
              <article
                key={p.slug}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-lg font-semibold">{p.title}</div>
                    <div className="text-xs text-zinc-600 dark:text-zinc-300">
                      {p.category}
                    </div>
                  </div>
                  {p.featured ? (
                    <span className="rounded-full bg-violet-600/10 px-2 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
                      Featured
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-200">
                  {p.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-zinc-200 bg-white px-2 py-1 text-xs text-zinc-700 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="scroll-mt-24">
          <div className="text-xs font-semibold text-zinc-500">// experience</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Professional Experience
          </h2>
          <div className="mt-6 space-y-4">
            {portfolio.experience.map((x) => (
              <article
                key={`${x.company}-${x.role}`}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="font-semibold">
                    {x.role} @ {x.company}
                  </div>
                  <div className="text-xs text-zinc-600 dark:text-zinc-300">
                    {x.start} {x.end ? `→ ${x.end}` : "→ Present"}
                    {x.location ? ` • ${x.location}` : ""}
                  </div>
                </div>
                <ul className="mt-3 space-y-1 text-sm text-zinc-700 dark:text-zinc-200">
                  {x.bullets.map((b) => (
                    <li key={b}>- {b}</li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-2">
                  {x.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-zinc-100 px-2 py-1 text-xs text-zinc-700 dark:bg-white/10 dark:text-zinc-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-24">
          <div className="text-xs font-semibold text-zinc-500">// contact</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">Contact</h2>
          <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <div className="text-sm text-zinc-700 dark:text-zinc-200">
              {portfolio.contact.email ? (
                <div>
                  <span className="text-zinc-500">email:</span>{" "}
                  {portfolio.contact.email}
                </div>
              ) : null}
              <div className="mt-3 flex flex-wrap gap-3 text-sm">
                {portfolio.contact.github ? (
                  <a className="hover:text-violet-600" href={portfolio.contact.github}>
                    GitHub
                  </a>
                ) : null}
                {portfolio.contact.linkedin ? (
                  <a className="hover:text-violet-600" href={portfolio.contact.linkedin}>
                    LinkedIn
                  </a>
                ) : null}
                {portfolio.contact.instagram ? (
                  <a className="hover:text-violet-600" href={portfolio.contact.instagram}>
                    Instagram
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
