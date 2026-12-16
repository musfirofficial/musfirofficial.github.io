import { CaseStudyResult, DesignDecisions } from "./CaseStudyResults.jsx";
import Section from "./CaseStudySection.jsx";
import video from "../assets/ATQAS/ATQAS.mp4";
import architectureImage from "../assets/ATQAS/atqas-architecture.svg";

export default function AtqasCaseStudy() {
  return (
    <article className="w-full space-y-12 pb-10 sm:space-y-16">
      <header className="pt-10 sm:pt-16">
        <h1 className="page-heading text-balance">Automated Textbook Question Answering System</h1>
        <p className="primary-copy mt-5 leading-relaxed text-neutral-700">ATQAS lets Sri Lankan students below Grade 11 ask questions about English-medium school textbooks and get explanations with references to the source book and page.</p>
        <video src={video} autoPlay muted loop playsInline aria-label="ATQAS demonstration" className="mt-6 block h-auto w-full rounded-lg border border-black" />
      </header>
      <Section title="Executive Summary">
        <p>Finding a specific answer in a school textbook can mean searching through an entire PDF. General-purpose AI assistants may be unfamiliar with Sri Lankan textbooks and can give confident answers that don’t match the syllabus. Uploading a PDF each time adds another step.</p>
        <p className="text-base italic leading-relaxed">Textbook copyright remains with the respective rights holders, including Sri Lanka’s Educational Publications Department for the textbooks it publishes.</p>
      </Section>
      <Section title="Problem Analysis">
        <p>Textbook PDFs are built for reading page by page. A relevant explanation might sit under an unfamiliar heading, inside a table, or next to a diagram. Keyword search can miss it when a student phrases the question differently. A general AI answer can also be hard to verify without a textbook reference.</p>
      </Section>
      <Section title="Solution">
        <p>ATQAS uses retrieval-augmented generation (RAG). It extracts content from textbook PDFs, breaks it into passages, and stores dense and sparse representations in Qdrant alongside metadata such as the textbook title, chapter, and page.</p>
        <p>When a student asks a question, ATQAS runs two searches together. Dense search finds passages with similar meaning, while sparse search matches important words and phrases. FastAPI sends the highest-ranked passages to openai/gpt-oss-120b through Groq. The React chat displays the explanation with textbook citations so students can check the source.</p>
      </Section>
      <Section title="Architecture and Stack">
        <figure>
          <a href={architectureImage} aria-label="Open the full-size ATQAS architecture diagram">
            <img src={architectureImage} alt="Local PDF extraction and embedding feed Qdrant and FastAPI. The React chat uses FastAPI for hybrid retrieval, relational storage, and answer generation through Groq." className="mx-auto w-full max-w-[52rem]" />
          </a>
          <figcaption className="mt-4 text-base italic leading-relaxed text-neutral-600">Local ingestion builds the passage index. At question time, FastAPI retrieves matching passages and returns the model’s explanation with textbook citations.</figcaption>
        </figure>
        <p>React and Vite power the interface. The Python backend uses FastAPI for both the ingestion catalog and the student chat.</p>
      </Section>
      <Section title="End Product">
        <p>Students can start a chat focused on one subject textbook or ask across the full textbook collection. In an all-textbooks chat, they can use @ to search within one textbook for a single question. Answers include textbook names and page references when available.</p>
        <CaseStudyResult value="94.85%">
          Top-five retrieval hit rate. A matching textbook passage appeared among the first five results for this share of benchmark questions.
        </CaseStudyResult>
      </Section>
      <Section title="Problems and Design Decisions">
        <DesignDecisions entries={[
            ["Tables and images", "Plain-text extraction can lose the relationships between table cells or miss information carried by a diagram. ATQAS uses Gemini Vision to capture content that depends on the page layout."],
            ["Retrieval quality", "Students may paraphrase a concept or ask about an exact term. Hybrid search covers both by combining similarity search with keyword matching."],
            ["Verifiable answers", "ATQAS preserves textbook and page metadata during ingestion so students can trace an explanation back to the source."],
            ["Local ingestion", "PDF extraction and embedding run separately from the chat flow. Students can search the prepared index without waiting for textbook processing."],
          ]} />
      </Section>
    </article>
  );
}
