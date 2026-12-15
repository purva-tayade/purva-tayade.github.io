import type { Metadata } from "next";
import { CaseHeader, Figure, NextProject, Section, Stats } from "@/components/case-study";
import { Pipeline } from "@/components/pipeline";

export const metadata: Metadata = {
  title: "sidequest: multi-agent job search",
  description: "A team of AI agents that finds visa-sponsoring jobs, tailors truthful resumes and fills in applications.",
};

const REPO = "https://github.com/purva-tayade/sidequest";
const LIVE = "https://sidequest-kappa-six.vercel.app";
const LINK = "font-medium underline decoration-brand-300 underline-offset-2";

export default function SidequestCase() {
  return (
    <article>
      <CaseHeader
        eyebrow="Case study · 2026"
        title="sidequest"
        tagline="A team of AI agents that finds recent jobs from employers that sponsor visas, tailors a truthful resume for each one, and fills in the application for me to review."
        meta={[
          { label: "Role", value: "Product owner and sole builder" },
          { label: "Stack", value: "Python, Claude agents, Next.js, Postgres, Playwright" },
          { label: "Status", value: "In daily use since Dec 2026" },
          { label: "Links", value: <>
            <a href={REPO} target="_blank" rel="noreferrer" className={LINK}>Code on GitHub ↗</a><br />
            <a href={LIVE} target="_blank" rel="noreferrer" className={LINK}>Live site ↗</a>{" "}
            <span className="text-neutral-500">(password-protected)</span>
          </> },
        ]}
      />

      <Figure src="/work/sidequest/jobs.jpg" alt="Jobs dashboard listing roles with sponsorship status, keyword match and apply buttons"
        width={1600} height={964} caption="The jobs dashboard: sponsorship status, keyword match before → after tailoring, and one-click auto-fill." />

      <Section n="01" title="The problem">
        <p>
          Looking for a job that comes with visa sponsorship is slow, scattered work. The same roles are spread across
          LinkedIn, Indeed, company career pages and applicant tracking systems like Greenhouse, Lever and Ashby, each
          with its own search and duplicates. Most postings never say whether the employer sponsors visas, so every
          promising job means a second round of research into the employer's filing history.
        </p>
        <p>
          Then each application needs its own resume, because screening software rewards the posting's exact
          wording. Rewriting by hand is tedious, and it's easy to drift into claiming skills you don't have.
        </p>
      </Section>

      <Section n="02" title="Goals">
        <ul>
          <li><strong>Only fresh, relevant jobs:</strong> under 14 days old, the right titles and country, no duplicates.</li>
          <li><strong>Sponsorship settled up front,</strong> with the evidence and sources visible, not just a yes or no.</li>
          <li><strong>A tailored resume for every job that never overstates,</strong> with skipped keywords listed.</li>
          <li><strong>A human always submits.</strong> Automation fills forms; I review and click Submit.</li>
          <li><strong>Close to zero running cost,</strong> on a Claude subscription and free hosting.</li>
        </ul>
      </Section>

      <Section n="03" title="What I built">
        <p>A daily pipeline of agents runs on my Mac. A small website shows the results and sends requests back to it.</p>
      </Section>
      <div className="container-page mt-6">
        <div className="card p-6">
          <Pipeline steps={[
            { title: "Source", note: "111 ATS boards + web search" },
            { title: "Verify", note: "posting text → filing history" },
            { title: "Tailor", note: "exact wording, evidence-checked" },
            { title: "Apply", note: "auto-fill, I submit" },
            { title: "Track", note: "website + Excel" },
          ]} />
          <p className="mt-5 text-sm leading-relaxed text-neutral-600">
            Agents run locally on Claude (Haiku) through Claude Code. The website (Next.js on Vercel, Postgres on
            Neon) only reads and writes a shared database. "Tailor this job" and "Auto-fill on my Mac" requests are
            queued there and picked up by a worker on the Mac every 5 minutes.
          </p>
        </div>
      </div>

      <Section n="04" title="Key decisions">
        <ul>
          <li><strong>Job board APIs first, web search second.</strong> Greenhouse, Lever and Ashby have free public APIs with exact dates and full descriptions. Web search fills the gaps and finds new boards to add.</li>
          <li><strong>Truthfulness enforced in code, not only in the prompt.</strong> Every keyword in a draft is checked against my resume and LinkedIn export. A draft that adds an unsupported skill is sent back, up to 3 rounds; if every draft fails, no resume is saved.</li>
          <li><strong>Cheap checks before expensive research.</strong> Sponsorship is first read from the posting text for free. Only silent postings trigger employer research, which is capped per run and cached for 30 days.</li>
          <li><strong>No automation where the terms forbid it.</strong> LinkedIn and Indeed jobs go to a manual list; the agents never log in to LinkedIn.</li>
          <li><strong>Measure before claiming.</strong> I built a <code className="font-mono text-sm">metrics</code> command that reports work done, speed, cost and reliability from the logs. Time saved is reported only for tasks I've actually timed by hand.</li>
        </ul>
      </Section>

      <Figure src="/work/sidequest/job-detail.jpg" alt="Job detail page with sponsorship evidence, keyword match and notes"
        width={1600} height={1568} caption="Each job shows the sponsorship verdict with sources, the match score, and the keywords left out because I don't have them." />

      <Section n="05" title="Results">
        <p>Measured from the project's own logs and database, Dec 4–14, 2026: one person, one job family, ten days.</p>
        <Stats items={[
          { value: "117", label: "new postings screened", note: "617 fetched incl. repeats" },
          { value: "118", label: "sponsorship checks done for me" },
          { value: "65", label: "resumes tailored" },
          { value: "18% → 37%", label: "average keyword match, before → after" },
          { value: "21", label: "applications sent", note: "about 12.6 a week" },
          { value: "$0.26", label: "Claude cost per application", note: "at API rates; not billed" },
        ]} />
        <p>
          The data changed the plan. Job board APIs returned 59–84 postings a day in seconds, while the web search
          agents found 8 postings in 10 runs and took over an hour each, at about half the cost of tailoring. Web
          search will move to a weekly run that only looks for new boards.
        </p>
      </Section>

      <Figure src="/work/sidequest/tailor.jpg" alt="Tailor a job page with a job link field"
        width={1600} height={964} caption="Paste any job link: the job researcher, profiler and resume strategist produce a tailored resume in about 2 minutes." />

      <Section n="06" title="What didn't work">
        <ul>
          <li><strong>Runs are slow:</strong> a daily run takes about 5 hours unattended; web search alone takes around 2.</li>
          <li><strong>The Mac must stay awake.</strong> Sleep broke Claude calls mid-run more than once.</li>
          <li><strong>Two early bugs</strong> (a moved resume file and a startup-order bug in the auto-filler) caused 3 crashed runs and repeated filler crashes. Both are fixed, and the metrics command now tracks crashes.</li>
          <li><strong>Sponsorship is probabilistic.</strong> Filing history shows an employer sponsored some roles, not this one; 45 of 161 jobs stayed "unknown".</li>
        </ul>
      </Section>

      <Section n="07" title="What's next">
        <ul>
          <li>Status history with dates, to measure response and interview rates by match score and source.</li>
          <li>Time each manual task once, so time saved is measured rather than guessed.</li>
          <li>Record what recruiters say about sponsorship, to measure verdict accuracy.</li>
          <li>Score every job against my profile before tailoring, and hide poor fits.</li>
        </ul>
      </Section>

      <NextProject href="/work/langchain-chatbot" title="Chat with your documents" />
    </article>
  );
}
