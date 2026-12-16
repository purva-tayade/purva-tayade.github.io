/**
 * Everything the site says about you lives here, so it's easy to edit.
 * Contact links that are left undefined are not shown.
 */
export const site = {
  name: "Purva Tayade",
  role: "Product Manager · Data & AI products",
  headline: "I turn messy data into products people use,",
  headlineAccent: "and build AI tools to prove the ideas work.",
  intro:
    "Product manager with 6+ years across insurance, banking, wealth management and healthcare, from discovery " +
    "through delivery. I pair product ownership with hands-on data and AI work: SQL, Python, machine learning, " +
    "and now multi-agent systems.",
  url: "https://purva-tayade.github.io",
  links: {
    github: "https://github.com/purva-tayade",
    linkedin: "https://www.linkedin.com/in/purva-tayade/" as string | undefined,
    email: "purva15.tayade@gmail.com" as string | undefined,
  },
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  year: string;
  tags: string[];
  stats: { value: string; label: string }[];
  image?: { src: string; alt: string; width: number; height: number };
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "sidequest",
    title: "sidequest",
    demo: "https://sidequest-kappa-six.vercel.app/demo",
    tagline: "Multi-agent job search for visa-sponsored roles",
    summary:
      "A team of AI agents that finds recent jobs from employers that sponsor visas, checks the sponsorship " +
      "evidence, tailors a truthful resume for each role, and fills in the application for me to review.",
    year: "2026",
    tags: ["Claude agents", "Python", "Next.js", "Postgres", "Playwright"],
    stats: [
      { value: "117", label: "new postings screened" },
      { value: "65", label: "resumes tailored" },
      { value: "18% → 37%", label: "avg. keyword match" },
      { value: "$0.26", label: "Claude cost per application*" },
    ],
    image: { src: "/work/sidequest/jobs.jpg", alt: "sidequest's jobs dashboard", width: 1600, height: 964 },
  },
  {
    slug: "langchain-chatbot",
    title: "Chat with your documents",
    tagline: "Retrieval-augmented chatbot with LangChain",
    summary:
      "A chatbot that answers questions about any PDF you upload, citing the passages it used. Built while " +
      "comparing retrieval strategies and answer chains to see where RAG fails and how to fix it.",
    year: "2024",
    tags: ["LangChain", "OpenAI", "Chroma", "RAG", "Panel"],
    stats: [
      { value: "4", label: "retrieval strategies compared" },
      { value: "3", label: "answer chains compared" },
      { value: "57", label: "chunks from a 22-page PDF" },
    ],
  },
];

export const experience = [
  {
    company: "Allianz Life",
    role: "Product Manager, Investment Asset Reporting Modernization",
    dates: "2026 – present",
    points: [
      "Led discovery for a reporting platform and defined an automation-first MVP and phased roadmap.",
      "Catalogued 208 business rules, found 34 schema discrepancies and an identifier issue affecting 1,246 records.",
    ],
  },
  {
    company: "EY",
    role: "Data Strategy & Analytics Lead · Product Manager · Senior Data Analyst",
    dates: "2021 – 2026",
    points: [
      "Led the data platform strategy for a wealth-management M&A program spanning 90 acquired firms; delivered the platform foundation in 12 weeks.",
      "Owned measurement for a redesigned digital banking platform; a three-dashboard analytics suite drove a 36% improvement in customer retention.",
      "Improved AML data quality 35% through entity resolution. Managed 5 direct reports.",
    ],
  },
  {
    company: "Master Electronics",
    role: "Data Analyst",
    dates: "2019 – 2020",
    points: ["Led a team of 4 building an ML dynamic-pricing product across 5M+ SKUs, delivering a 30% revenue increase."],
  },
  {
    company: "Certify Health",
    role: "Data Analyst",
    dates: undefined as string | undefined,
    points: ["Turned device data from 9K+ legacy customers into a $4M+ recurring-revenue analytics product."],
  },
  {
    company: "Accenture",
    role: "Data Analyst",
    dates: "2018 – 2019",
    points: ["Delivered compliance reporting from SAP data to 17+ stakeholders; 2 automated interfaces improved decision-making efficiency 22%."],
  },
];

export const skills = [
  { group: "Product", items: ["Discovery", "MVP & roadmaps", "Prioritization", "A/B testing", "KPIs", "Agile / SAFe"] },
  { group: "Data", items: ["SQL", "Python", "Snowflake", "Databricks", "Azure", "Tableau", "Power BI", "Data modeling"] },
  { group: "AI & ML", items: ["Multi-agent systems", "RAG", "LangChain", "Claude", "scikit-learn", "Prompt design"] },
];

export const education = [
  { school: "Arizona State University", degree: "M.S. Business Analytics", year: "2020" },
  { school: "NMIMS University", degree: "B.Tech Information Technology", year: "2018" },
  { school: "Scaled Agile", degree: "SAFe 6 Product Owner / Product Manager (POPM)", year: "" },
];
