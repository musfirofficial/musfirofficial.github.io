import hawkImage from "../assets/hawk/hawk.png";
import stockSphereImage from "../assets/stocksphere/stocksphere.png";
import atqasImage from "../assets/ATQAS/ATQAS.png";
import allcdsImage from "../assets/allcds/Untitled Design(5).png";

const allcds = {
  id: "allcds",
  title: "ALLCDS",
  period: "2025",
  category: "Blood cell image review",
  summary: "Review individual blood cell predictions, trace each score to its source image, and compare samples across visits.",
  image: allcdsImage,
  link: "#project-allcds",
  buttonUrl: "https://github.com/musfirofficial/ALLCDS",
};

// Featured Projects (shown on Home page)
export const projects = [
  {
    id: "stocksphere",
    title: "StockSphere",
    workSummary: "An inventory platform that brings purchasing, warehouse operations, and stock tracking together.",
    period: "2025",
    summary:
      "StockSphere is a modern, transaction-backed inventory, procurement, and warehouse operations management platform designed to eliminate operational blind spots, automate replenishment workflows, prevent stockouts, and enforce strict role-based audit governance. Built with Next.js 16 (React 19) and FastAPI (Python 3.11+) with asynchronous SQLAlchemy 2.0, StockSphere delivers high-density enterprise data visibility, batch lot tracking, multi-tier supplier sourcing, and chart-free decision-ready reporting.",
    image: stockSphereImage,
    link: "https://github.com/musfirofficial/StockSphere",
    buttonType: "repository",
    buttonUrl: "https://github.com/musfirofficial/StockSphere",
    badge: "Enterprise Platform",
    websiteUrl: "https://github.com/musfirofficial/StockSphere",
    githubUrl: "https://github.com/musfirofficial/StockSphere",
    colorScheme: "emerald",
    mockupType: "stocksphere",
  },
  {
    id: "atqas",
    title: "ATQAS",
    workSummary: "An AI tool that answers questions about textbooks and cites the passages it used.",
    period: "2026",
    summary:
      "Automated Textbook Question Answering System. An end-to-end AI platform employing Retrieval-Augmented Generation (RAG), vector similarity indexing, and multi-modal semantic document parsing to answer complex academic curricula queries with citations.",
    image: atqasImage,
    link: "https://github.com/musfirofficial/ATQAS",
    buttonType: "repository",
    buttonUrl: "https://github.com/musfirofficial/ATQAS",
    badge: "AI & NLP System",
    websiteUrl: "https://github.com/musfirofficial/ATQAS",
    githubUrl: "https://github.com/musfirofficial/ATQAS",
    colorScheme: "indigo",
    stats: {
      metric1: { label: "Curricula Chunks", value: "250K+" },
      metric2: { label: "Citation Fidelity", value: "98.8%" },
      metric3: { label: "Retrieval Time", value: "120ms" },
    },
    mockupType: "atqas",
  },
  {
    id: "hawk",
    title: "Hawk",
    workSummary: "An offline-first personal finance app for tracking spending and debt, and budgeting with envelopes.",
    period: "2026",
    summary:
      "An offline personal finance app that connects account balances, loans, repayments, and monthly budgets in a local ledger.",
    image: hawkImage,
    link: "https://github.com/musfirofficial/Hawk",
    buttonType: "repository",
    buttonUrl: "https://github.com/musfirofficial/Hawk",
    badge: "Offline-First System",
    websiteUrl: "https://github.com/musfirofficial/Hawk",
    githubUrl: "https://github.com/musfirofficial/Hawk",
    colorScheme: "amber",
    mockupType: "hawk",
  },
  allcds,
];

// Complete Archive of All Projects (shown on the "See all" Projects Page)
// Put your custom links in `link` and image URLs in `image`
export const allProjects = [
  {
    id: "stocksphere",
    title: "StockSphere",
    category: "IMS & SCM Platform",
    period: "2025",
    summary: "Modern transaction-backed inventory, procurement, and warehouse operations management platform.",
    image: stockSphereImage,
    link: "#project-stocksphere",
  },
  {
    id: "atqas",
    title: "ATQAS AI",
    category: "RAG & NLP Engine",
    period: "2026",
    summary: "Automated textbook question answering system with vector retrieval and semantic citation.",
    image: atqasImage,
    link: "#project-atqas",
  },
  {
    id: "hawk",
    title: "Hawk Finance",
    category: "Offline Ledger & Cashflow",
    period: "2026",
    summary: "Offline-first personal financial ledger, debt tracker, and envelope budgeting system.",
    image: hawkImage,
    link: "#project-hawk",
  },
  allcds,
  {
    id: "apexpos",
    title: "ApexPOS",
    category: "Retail & Multi-Store POS",
    period: "2024",
    summary: "High-speed retail point-of-sale system with offline resilience, barcode scanning, and receipt printing.",
    image: "https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=1600&h=1200&q=80",
    link: "https://github.com/musfirofficial",
  },
  {
    id: "synvey",
    title: "Synvey Intelligence",
    category: "AI SaaS & Synthesis",
    period: "2024",
    summary: "AI-driven survey analytics synthesizing qualitative user sentiment and customer feedback.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1600&h=1200&q=80",
    link: "https://github.com/musfirofficial",
  },
  {
    id: "vectorcore",
    title: "VectorCore Pipeline",
    category: "Vector Index & Embeddings",
    period: "2024",
    summary: "FastAPI and ChromaDB pipeline for semantic document chunking, indexing, and reranking.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&h=1200&q=80",
    link: "https://github.com/musfirofficial",
  },
  {
    id: "cloudflow",
    title: "CloudFlow IMS",
    category: "Supply Chain & Logistics",
    period: "2023",
    summary: "Real-time dispatch, multi-location batching, and supply chain tracking for distributed commerce.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&h=1200&q=80",
    link: "https://github.com/musfirofficial",
  },
];
