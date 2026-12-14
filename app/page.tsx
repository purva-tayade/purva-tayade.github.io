import { ProjectCard } from "@/components/project-card";
import { ContactLinks } from "@/components/site-chrome";
import { education, experience, projects, site, skills } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Intro */}
      <section className="container-page pt-20 pb-16 sm:pt-28">
        <p className="eyebrow">{site.role}</p>
        <h1 className="display mt-4 max-w-3xl text-5xl leading-[1.05] sm:text-6xl">
          {site.headline}{" "}
          <span className="bg-gradient-to-t from-brand-300/70 from-35% to-transparent to-35%">{site.headlineAccent}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600">{site.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className="btn-primary">See my work ↓</a>
          <a href={site.links.github} target="_blank" rel="noreferrer" className="btn-ghost">GitHub ↗</a>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="container-page scroll-mt-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="display mt-2 text-4xl">Things I've built</h2>
          </div>
        </div>
        <div className="mt-8 space-y-6">
          {projects.map((p) => <ProjectCard key={p.slug} p={p} />)}
        </div>
        <p className="mt-4 text-xs text-neutral-500">* Priced at Claude API rates; it runs on a Claude subscription, so it wasn't billed.</p>
      </section>

      {/* About */}
      <section id="about" className="container-page mt-28 scroll-mt-20">
        <p className="eyebrow">About</p>
        <h2 className="display mt-2 text-4xl">Product, data and AI</h2>
        <div className="mt-10 grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <ol className="relative space-y-8 border-l border-neutral-200 pl-6">
            {experience.map((e) => (
              <li key={e.company} className="relative">
                <span className="absolute top-1.5 -left-[29px] size-2.5 rounded-full border-2 border-paper bg-brand-400 ring-1 ring-brand-500/40" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="font-semibold">{e.company}</h3>
                  {e.dates && <span className="text-sm tabular-nums text-neutral-500">{e.dates}</span>}
                </div>
                <p className="text-sm text-neutral-600">{e.role}</p>
                <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-neutral-700">
                  {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <div className="space-y-8">
            {skills.map((s) => (
              <div key={s.group}>
                <h3 className="eyebrow">{s.group}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">{s.items.map((i) => <span key={i} className="chip">{i}</span>)}</div>
              </div>
            ))}
            <div>
              <h3 className="eyebrow">Education</h3>
              <ul className="mt-3 space-y-3">
                {education.map((e) => (
                  <li key={e.degree} className="text-sm">
                    <div className="font-medium">{e.degree}</div>
                    <div className="text-neutral-500">{e.school}{e.year ? ` · ${e.year}` : ""}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container-page mt-28 scroll-mt-20">
        <div className="card relative overflow-hidden px-8 py-12 sm:px-12">
          <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-brand-200/60 blur-3xl" />
          <p className="eyebrow relative">Contact</p>
          <h2 className="display relative mt-2 max-w-xl text-4xl">Hiring for a data or AI product role? Let's talk.</h2>
          <div className="relative mt-8"><ContactLinks large /></div>
        </div>
      </section>
    </>
  );
}
