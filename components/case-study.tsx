import Image from "next/image";
import Link from "next/link";

export function CaseHeader({ eyebrow, title, tagline, meta }: {
  eyebrow: string; title: string; tagline: string; meta: { label: string; value: React.ReactNode }[];
}) {
  return (
    <header className="container-page pt-12 sm:pt-16">
      <Link href="/#work" className="text-sm font-medium text-neutral-500 transition hover:text-ink">← All work</Link>
      <p className="eyebrow mt-10">{eyebrow}</p>
      <h1 className="display mt-3 text-5xl leading-[1.05] sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-xl leading-relaxed text-neutral-600">{tagline}</p>
      <dl className="mt-10 grid gap-6 border-y border-neutral-200 py-6 text-sm sm:grid-cols-4">
        {meta.map((m) => (
          <div key={m.label}>
            <dt className="eyebrow">{m.label}</dt>
            <dd className="mt-1.5 leading-relaxed text-neutral-800">{m.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

export function Section({ n, title, children, wide = false }: { n: string; title: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <section className="container-page mt-20">
      <div className={`grid gap-6 ${wide ? "" : "md:grid-cols-[180px_1fr]"}`}>
        <div className="flex items-baseline gap-3 md:block">
          <span className="font-mono text-sm text-brand-700">{n}</span>
          <h2 className="display text-3xl md:mt-2">{title}</h2>
        </div>
        <div className="prose-case max-w-2xl [&>*:first-child]:mt-0">{children}</div>
      </div>
    </section>
  );
}

export function Figure({ src, alt, width, height, caption }: { src: string; alt: string; width: number; height: number; caption: string }) {
  return (
    <figure className="container-page mt-12">
      <div className="card overflow-hidden p-2">
        <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1024px) 976px, 100vw" className="rounded-xl" />
      </div>
      <figcaption className="mt-3 text-center text-sm text-neutral-500">{caption}</figcaption>
    </figure>
  );
}

export function Stats({ items }: { items: { value: string; label: string; note?: string }[] }) {
  return (
    <div className="not-prose mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {items.map((s) => (
        <div key={s.label} className="card p-4">
          <div className="text-2xl font-semibold tracking-tight tabular-nums">{s.value}</div>
          <div className="mt-1 text-sm leading-snug text-neutral-600">{s.label}</div>
          {s.note && <div className="mt-1 text-xs text-neutral-400">{s.note}</div>}
        </div>
      ))}
    </div>
  );
}

export function Callout({ children }: { children: React.ReactNode }) {
  return <div className="mt-6 rounded-xl border border-brand-200 bg-brand-50 px-5 py-4 text-[15px] leading-relaxed text-brand-800">{children}</div>;
}

export function NextProject({ href, title }: { href: string; title: string }) {
  return (
    <div className="container-page mt-24">
      <Link href={href} className="card group flex items-center justify-between px-7 py-6 transition hover:border-neutral-300">
        <div>
          <div className="eyebrow">Next project</div>
          <div className="display mt-1 text-2xl">{title}</div>
        </div>
        <span className="text-2xl transition group-hover:translate-x-1">→</span>
      </Link>
    </div>
  );
}
