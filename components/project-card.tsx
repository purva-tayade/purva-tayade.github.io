import Image from "next/image";
import Link from "next/link";
import { Pipeline, RAG_STEPS } from "@/components/pipeline";
import type { Project } from "@/lib/site";

export function ProjectCard({ p }: { p: Project }) {
  return (
    <article
      className="card group relative grid overflow-hidden transition hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-12px_rgb(0_0_0/0.18)] md:grid-cols-[1.15fr_1fr]">
      <div className="relative min-h-56 overflow-hidden border-b border-neutral-100 bg-gradient-to-br from-brand-100 via-brand-50 to-white md:border-r md:border-b-0">
        {p.image ? (
          <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height}
            sizes="(min-width: 768px) 560px, 100vw"
            className="absolute top-8 left-8 w-[150%] max-w-none rounded-lg border border-neutral-200 shadow-xl transition duration-500 group-hover:-translate-y-1" />
        ) : (
          <div className="flex h-full items-center bg-ink p-8">
            <Pipeline steps={RAG_STEPS} tone="card" />
          </div>
        )}
      </div>
      <div className="flex flex-col p-7">
        <div className="flex items-center gap-2 text-xs text-neutral-500">
          <span>{p.year}</span><span aria-hidden>·</span><span>{p.tagline}</span>
        </div>
        <h3 className="display mt-2 text-3xl">{p.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">{p.summary}</p>
        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
          {p.stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-lg font-semibold tabular-nums">{s.value}</dd>
              <dd className="text-xs text-neutral-500">{s.label}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          {/* The case-study link covers the whole card; the demo button sits above it. */}
          <Link href={`/work/${p.slug}`} className="text-sm font-semibold text-ink after:absolute after:inset-0 after:content-['']">
            Read the case study <span className="inline-block transition group-hover:translate-x-1">→</span>
          </Link>
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer" className="btn-ghost relative z-10 px-4 py-2">
              Live demo ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
