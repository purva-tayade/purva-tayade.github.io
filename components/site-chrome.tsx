import Link from "next/link";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200/60 bg-paper/80 backdrop-blur-md">
      <nav className="container-page flex h-14 items-center gap-6 text-sm">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="grid size-7 place-items-center rounded-lg bg-brand-400 font-display text-[15px] text-ink">PT</span>
          <span className="hidden sm:inline">{site.name}</span>
        </Link>
        <div className="ml-auto flex items-center gap-1">
          <Link href="/#work" className="rounded-full px-3 py-1.5 text-neutral-600 transition hover:bg-neutral-900/5 hover:text-ink">Work</Link>
          <Link href="/#about" className="rounded-full px-3 py-1.5 text-neutral-600 transition hover:bg-neutral-900/5 hover:text-ink">About</Link>
          <Link href="/#contact" className="rounded-full px-3 py-1.5 text-neutral-600 transition hover:bg-neutral-900/5 hover:text-ink">Contact</Link>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-neutral-200/70">
      <div className="container-page flex flex-wrap items-center justify-between gap-3 py-8 text-sm text-neutral-500">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <ContactLinks />
      </div>
    </footer>
  );
}

export function ContactLinks({ large = false }: { large?: boolean }) {
  const { github, linkedin, email } = site.links;
  const items = [
    linkedin && { href: linkedin, label: "LinkedIn" },
    github && { href: github, label: "GitHub" },
    email && { href: `mailto:${email}`, label: email },
  ].filter(Boolean) as { href: string; label: string }[];
  return (
    <div className={`flex flex-wrap items-center ${large ? "gap-3" : "gap-5"}`}>
      {items.map((i) => (
        <a key={i.href} href={i.href} target={i.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
          className={large ? "btn-ghost" : "transition hover:text-ink"}>
          {i.label}{large && i.href.startsWith("http") ? " ↗" : ""}
        </a>
      ))}
    </div>
  );
}
