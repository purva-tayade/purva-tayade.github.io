/** A left-to-right flow of labelled steps, used for architecture diagrams.
 * On small screens the steps wrap, so arrows are replaced by step numbers. */
export function Pipeline({ steps, tone = "light" }: { steps: { title: string; note?: string }[]; tone?: "light" | "card" }) {
  const dark = tone === "card";
  return (
    <ol className="flex flex-wrap items-stretch gap-2 sm:gap-y-3">
      {steps.map((s, i) => (
        <li key={s.title} className="flex items-center">
          <div className={`rounded-xl border px-3.5 py-2.5 ${dark ? "border-white/15 bg-white/10 text-white" : "border-neutral-200 bg-white"}`}>
            <div className="text-sm font-semibold">
              <span className={`mr-1.5 font-mono text-xs sm:hidden ${dark ? "text-white/40" : "text-neutral-400"}`}>{i + 1}</span>
              {s.title}
            </div>
            {s.note && <div className={`mt-0.5 text-xs ${dark ? "text-white/60" : "text-neutral-500"}`}>{s.note}</div>}
          </div>
          {i < steps.length - 1 && (
            <span aria-hidden className={`hidden pl-2 sm:inline ${dark ? "text-white/40" : "text-neutral-300"}`}>→</span>
          )}
        </li>
      ))}
    </ol>
  );
}

export const RAG_STEPS = [
  { title: "Load", note: "PDF upload" },
  { title: "Split", note: "~1,000-char chunks" },
  { title: "Embed", note: "OpenAI" },
  { title: "Store", note: "Chroma" },
  { title: "Retrieve", note: "similarity · MMR" },
  { title: "Answer", note: "GPT-3.5 + memory" },
];
