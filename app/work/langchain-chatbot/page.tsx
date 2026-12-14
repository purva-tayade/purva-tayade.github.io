import type { Metadata } from "next";
import { CaseHeader, Callout, NextProject, Section, Stats } from "@/components/case-study";
import { Pipeline, RAG_STEPS } from "@/components/pipeline";

export const metadata: Metadata = {
  title: "Chat with your documents",
  description: "A retrieval-augmented chatbot built with LangChain, comparing retrieval strategies and answer chains.",
};

const REPO = "https://github.com/purva-tayade/LangChain_ChatBot";

export default function LangchainCase() {
  return (
    <article>
      <CaseHeader
        eyebrow="Case study · 2024"
        title="Chat with your documents"
        tagline="A chatbot that answers questions about any PDF you upload, built while testing where retrieval-augmented generation breaks and how to fix it."
        meta={[
          { label: "Role", value: "Builder" },
          { label: "Stack", value: "LangChain, OpenAI (GPT-3.5, embeddings), Chroma, Panel" },
          { label: "Based on", value: "DeepLearning.AI's LangChain: Chat with Your Data course" },
          { label: "Code", value: <a href={REPO} target="_blank" rel="noreferrer" className="font-medium underline decoration-brand-300 underline-offset-2">GitHub ↗</a> },
        ]}
      />

      <div className="container-page mt-12">
        <div className="rounded-2xl bg-ink p-8 sm:p-10">
          <p className="eyebrow !text-white/50">How it works</p>
          <div className="mt-5"><Pipeline steps={RAG_STEPS} tone="card" /></div>
        </div>
      </div>

      <Section n="01" title="The problem">
        <p>
          Language models don't know what's in your documents, and pasting a long PDF into a prompt doesn't scale.
          Retrieval-augmented generation (RAG) fixes this by finding the most relevant passages and giving only those
          to the model. But each step, from how you split the text to how you search it, changes whether the answer is
          right.
        </p>
      </Section>

      <Section n="02" title="What I built">
        <ul>
          <li>A pipeline that loads a PDF, splits it into overlapping chunks, embeds them with OpenAI and stores them in a Chroma vector database.</li>
          <li>Retrieval with four strategies: similarity search, maximum marginal relevance (MMR), self-query (the model turns "page 4" into a metadata filter) and contextual compression (the model keeps only the relevant sentences).</li>
          <li>Question answering with a prompt that tells the model to say "I don't know" rather than guess, returning the source passages with each answer.</li>
          <li>Conversation memory, and a Panel chat interface where you upload a PDF and ask follow-up questions.</li>
        </ul>
        <Stats items={[
          { value: "22 → 57", label: "pages split into ~1,500-character chunks" },
          { value: "4", label: "retrieval strategies compared" },
          { value: "3", label: "answer chains compared: stuff, map-reduce, refine" },
        ]} />
      </Section>

      <Section n="03" title="What I found">
        <ul>
          <li><strong>Chunk size matters.</strong> Splitting by 10 tokens turned the same 22 pages into 1,557 fragments too small to carry meaning; ~1,500-character chunks with overlap kept sentences whole.</li>
          <li><strong>Plain similarity search returns duplicates.</strong> The store held repeated copies of chunks, so the top results were the same passage twice. MMR fixed this by favouring results that differ from each other.</li>
          <li><strong>Specific questions need metadata.</strong> "What is said on page 4?" fails as a meaning search. The self-query retriever turned it into a filter on the page number.</li>
          <li><strong>Follow-ups need memory.</strong> Asked "why are those prerequisites needed?" right after a question about probability, the chain without memory answered about computer science prerequisites. With memory it correctly answered about probability and statistics.</li>
          <li><strong>Answer chains trade cost for coverage.</strong> All three said cooking isn't a class topic; map-reduce and refine make more model calls to read more passages.</li>
        </ul>
      </Section>

      <Section n="04" title="What I took from it">
        <p>
          Most RAG failures are retrieval failures, not model failures. As a product manager, that changes where I'd
          put effort and measurement: test retrieval quality on real questions first, show sources so users can check
          answers, and let the model say it doesn't know.
        </p>
        <Callout>
          I built this while working through DeepLearning.AI's <em>LangChain: Chat with Your Data</em> course, using
          its CS229 lecture transcript as the test document.
        </Callout>
      </Section>

      <NextProject href="/work/sidequest" title="sidequest" />
    </article>
  );
}
