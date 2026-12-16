import React from 'react';
import { 
  Package, 
  Layers, 
  TrendingUp, 
  CheckCircle2, 
  Cpu, 
  Sparkles, 
  BookOpen, 
  Search, 
  ArrowRight, 
  Wallet, 
  PieChart, 
  ShieldCheck, 
  GraduationCap, 
  Users, 
  FileSpreadsheet,
  ExternalLink,
  ChevronRight,
  Database
} from 'lucide-react';

export default function ProjectMockup({ project, onOpen }) {
  const type = project.mockupType;

  return (
    <div 
      onClick={onOpen}
      className="group relative w-full aspect-[16/10] sm:aspect-[16/10] bg-[#f4f3f0] rounded-2xl md:rounded-3xl border border-neutral-300/60 overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] transition-all duration-500 cursor-pointer select-none"
    >
      {/* Top Subtle Window Header */}
      <div className="absolute top-0 inset-x-0 h-9 bg-neutral-200/50 backdrop-blur-sm border-b border-neutral-300/50 px-4 flex items-center justify-between z-20">
        <div className="flex items-center space-x-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-300 group-hover:bg-[#ff5f56] transition-colors duration-200" />
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-300 group-hover:bg-[#ffbd2e] transition-colors duration-200" />
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-300 group-hover:bg-[#27c93f] transition-colors duration-200" />
        </div>
        <div className="hidden sm:block text-[11px] font-mono text-neutral-500 truncate max-w-[200px] tracking-tight">
          {project.title.toLowerCase()}.musfir.dev
        </div>
        <div className="text-neutral-400 group-hover:text-neutral-700 transition-colors">
          <ExternalLink className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Mockup Canvas */}
      <div className="pt-9 h-full w-full overflow-hidden flex flex-col">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <>
            {type === 'stocksphere' && <StockSphereMockup />}
            {type === 'atqas' && <AtqasMockup />}
            {type === 'hawk' && <HawkMockup />}
            {type === 'madhrasa' && <MadhrasaMockup />}
          </>
        )}
      </div>

      {/* Hover Overlay Hint */}
      <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/5 transition-colors pointer-events-none flex items-center justify-center">
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/95 text-neutral-900 text-xs font-medium px-3.5 py-1.5 rounded-full shadow-md backdrop-blur-sm">
          Click to inspect project
        </span>
      </div>
    </div>
  );
}

function StockSphereMockup() {
  return (
    <div className="flex-1 bg-[#0f141c] text-neutral-200 p-4 sm:p-5 flex flex-col justify-between font-sans text-xs">
      {/* App Bar */}
      <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[11px]">
            SS
          </div>
          <span className="font-semibold text-white tracking-tight">StockSphere OS</span>
          <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800/60 px-1.5 py-0.5 rounded">
            Live Replenish
          </span>
        </div>
        <div className="flex items-center gap-3 text-neutral-400 text-[11px]">
          <span>Lot Sync: 99.9%</span>
          <span className="text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Telemetry Active
          </span>
        </div>
      </div>

      {/* Key Numbers Grid */}
      <div className="grid grid-cols-3 gap-2.5 my-3">
        <div className="bg-neutral-900/80 border border-neutral-800 p-2.5 rounded-lg">
          <div className="text-neutral-400 text-[10px]">Tracked SKUs</div>
          <div className="text-sm font-semibold text-white mt-0.5">14,280</div>
          <div className="text-[10px] text-emerald-400 mt-0.5">↑ 4.2% this week</div>
        </div>
        <div className="bg-neutral-900/80 border border-neutral-800 p-2.5 rounded-lg">
          <div className="text-neutral-400 text-[10px]">Active Batches</div>
          <div className="text-sm font-semibold text-white mt-0.5">640 Lots</div>
          <div className="text-[10px] text-neutral-400 mt-0.5">Zero expiry risk</div>
        </div>
        <div className="bg-neutral-900/80 border border-neutral-800 p-2.5 rounded-lg">
          <div className="text-neutral-400 text-[10px]">Pending POs</div>
          <div className="text-sm font-semibold text-amber-400 mt-0.5">18 Orders</div>
          <div className="text-[10px] text-neutral-400 mt-0.5">Auto-dispatched</div>
        </div>
      </div>

      {/* Table Mockup */}
      <div className="flex-1 bg-neutral-900/60 border border-neutral-800 rounded-lg p-2.5 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-neutral-400 text-[10px] pb-1.5 border-b border-neutral-800/80 font-mono">
          <span>BATCH / LOT #</span>
          <span>SUPPLIER</span>
          <span>HEALTH STATUS</span>
        </div>
        <div className="space-y-1.5 pt-1 text-[11px]">
          <div className="flex items-center justify-between font-mono">
            <span className="text-white">LOT-9021-X</span>
            <span className="text-neutral-300">Vertex Logistics</span>
            <span className="text-emerald-400 text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded">Optimal</span>
          </div>
          <div className="flex items-center justify-between font-mono">
            <span className="text-white">LOT-8842-A</span>
            <span className="text-neutral-300">Apex Pharma Corp</span>
            <span className="text-emerald-400 text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded">Optimal</span>
          </div>
          <div className="flex items-center justify-between font-mono">
            <span className="text-white">LOT-7419-C</span>
            <span className="text-neutral-300">Nova Microparts</span>
            <span className="text-amber-400 text-[10px] bg-amber-500/10 px-1.5 py-0.5 rounded">Reorder Trigger</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AtqasMockup() {
  return (
    <div className="flex-1 bg-[#13111c] text-neutral-200 p-4 sm:p-5 flex flex-col justify-between font-sans text-xs">
      {/* App Bar */}
      <div className="flex items-center justify-between border-b border-indigo-950 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-[11px]">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <span className="font-semibold text-white tracking-tight">ATQAS RAG Engine</span>
          <span className="text-[10px] bg-indigo-950 text-indigo-300 border border-indigo-800/60 px-1.5 py-0.5 rounded font-mono">
            Vector Embeddings v2
          </span>
        </div>
        <div className="text-[11px] text-neutral-400">
          ChromaDB Indexed: <span className="text-indigo-400 font-mono">250K tokens</span>
        </div>
      </div>

      {/* Query Bar */}
      <div className="my-2.5 bg-neutral-900/90 border border-indigo-900/50 rounded-lg p-2.5 flex items-center gap-2 text-neutral-300">
        <Search className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
        <span className="text-[11px] truncate text-neutral-200">
          Explain Byzantine Fault Tolerance in distributed consensus algorithms.
        </span>
      </div>

      {/* Answer & Citation Card */}
      <div className="flex-1 bg-indigo-950/20 border border-indigo-900/40 rounded-lg p-3 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-mono text-indigo-300 uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span> Grounded Answer (Confidence 98.8%)
            </span>
            <span className="text-[10px] text-neutral-400 font-mono">Latency: 120ms</span>
          </div>
          <p className="text-[11px] text-neutral-300 leading-relaxed line-clamp-3">
            Byzantine Fault Tolerance (BFT) guarantees that a distributed system functions correctly even if up to <strong className="text-white font-medium">f</strong> nodes fail or act arbitrarily maliciously, provided total nodes <strong className="text-white font-medium">n ≥ 3f + 1</strong>.
          </p>
        </div>

        {/* Citations list */}
        <div className="pt-2 border-t border-indigo-900/40 flex items-center gap-2 text-[10px]">
          <span className="text-neutral-400">Citations:</span>
          <span className="bg-indigo-900/60 text-indigo-200 px-2 py-0.5 rounded border border-indigo-700/50">
            [1] Distributed Systems Principles, Ch. 7, p. 214
          </span>
          <span className="bg-indigo-900/60 text-indigo-200 px-2 py-0.5 rounded border border-indigo-700/50 hidden sm:inline">
            [2] Castro & Liskov (1999)
          </span>
        </div>
      </div>
    </div>
  );
}

function HawkMockup() {
  return (
    <div className="flex-1 bg-[#121316] text-neutral-200 p-4 sm:p-5 flex flex-col justify-between font-sans text-xs">
      {/* App Bar */}
      <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-[11px]">
            <Wallet className="w-3.5 h-3.5" />
          </div>
          <span className="font-semibold text-white tracking-tight">Hawk Finance</span>
          <span className="text-[10px] bg-amber-950 text-amber-300 border border-amber-800/60 px-1.5 py-0.5 rounded">
            Local-First Encrypted
          </span>
        </div>
        <div className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          SQLite Synced
        </div>
      </div>

      {/* Envelope Progress Bars */}
      <div className="my-2.5 space-y-2">
        <div>
          <div className="flex justify-between text-[11px] mb-1">
            <span className="text-neutral-300">Engineering & Tech Hardware</span>
            <span className="font-mono text-white">$1,850 / $2,500</span>
          </div>
          <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
            <div className="h-full bg-amber-400 rounded-full" style={{ width: '74%' }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[11px] mb-1">
            <span className="text-neutral-300">Emergency & Debt Buffer</span>
            <span className="font-mono text-white">$8,400 / $10,000</span>
          </div>
          <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400 rounded-full" style={{ width: '84%' }}></div>
          </div>
        </div>
      </div>

      {/* Ledger Feed */}
      <div className="bg-neutral-900/70 border border-neutral-800 rounded-lg p-2.5 space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-neutral-200">Freelance Retainer (Client A)</span>
          <span className="text-emerald-400 font-mono font-medium">+$2,400.00</span>
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-neutral-200">AWS Infrastructure & GPU Nodes</span>
          <span className="text-neutral-400 font-mono">-$124.50</span>
        </div>
      </div>
    </div>
  );
}

function MadhrasaMockup() {
  return (
    <div className="flex-1 bg-[#15191e] text-neutral-200 p-4 sm:p-5 flex flex-col justify-between font-sans text-xs">
      {/* App Bar */}
      <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-[11px]">
            <GraduationCap className="w-3.5 h-3.5" />
          </div>
          <span className="font-semibold text-white tracking-tight">Dheeniyyah Madhrasa Portal</span>
        </div>
        <span className="text-[10px] bg-sky-950 text-sky-300 border border-sky-800/60 px-1.5 py-0.5 rounded font-mono">
          Semester 2 Records
        </span>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-2 my-2.5 text-center">
        <div className="bg-neutral-900/80 border border-neutral-800 p-2 rounded">
          <div className="text-[10px] text-neutral-400">Total Enrolled</div>
          <div className="text-sm font-semibold text-white mt-0.5">620 Students</div>
        </div>
        <div className="bg-neutral-900/80 border border-neutral-800 p-2 rounded">
          <div className="text-[10px] text-neutral-400">Avg Attendance</div>
          <div className="text-sm font-semibold text-emerald-400 mt-0.5">96.4%</div>
        </div>
        <div className="bg-neutral-900/80 border border-neutral-800 p-2 rounded">
          <div className="text-[10px] text-neutral-400">Reports Issued</div>
          <div className="text-sm font-semibold text-white mt-0.5">100%</div>
        </div>
      </div>

      {/* Student List */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-lg p-2.5 text-[11px] space-y-1.5">
        <div className="flex items-center justify-between text-neutral-300">
          <span>Hifz & Arabic Studies (Grade 10)</span>
          <span className="text-emerald-400 font-mono text-[10px]">32 / 32 Present</span>
        </div>
        <div className="flex items-center justify-between text-neutral-300">
          <span>Islamic Jurisprudence (Grade 8)</span>
          <span className="text-emerald-400 font-mono text-[10px]">28 / 28 Present</span>
        </div>
      </div>
    </div>
  );
}
