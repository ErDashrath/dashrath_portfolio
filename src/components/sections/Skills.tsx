'use client';

import type { LucideIcon } from 'lucide-react';
import { Brain, ClipboardCheck, Cloud, Cpu, Database, LayoutTemplate, Mic, Server, ShieldCheck, Zap } from 'lucide-react';
import Section, { SectionHeading } from '@/components/Section';

// `skills` = used in shipped or benchmarked work; `familiar` = working knowledge.
const categories: { name: string; icon: LucideIcon; skills: string[]; familiar?: string[] }[] = [
  {
    name: 'Agentic / LLM Orchestration',
    icon: Brain,
    skills: ['MCP', 'LangGraph', 'LangChain', 'tool calling', 'text-to-SQL', 'prompt caching', 'Haystack', 'CrewAI'],
  },
  {
    name: 'Evals & Benchmarking',
    icon: ClipboardCheck,
    skills: ['Terminal-Bench', 'Aider Polyglot', 'Recall@k / MRR / nDCG', 'LLM-as-judge', 'LangSmith', 'CI quality gates'],
    familiar: ['Ragas'],
  },
  {
    name: 'Security & Guardrails',
    icon: ShieldCheck,
    skills: ['sandboxing (bubblewrap)', 'egress allowlists', 'credential isolation', 'approval gates', 'RBAC', 'audit logs'],
  },
  {
    name: 'LLM Inference & Fine-Tuning',
    icon: Zap,
    skills: ['llama.cpp', 'GGUF', 'speculative decoding (MTP)', 'KV-cache quantisation', 'Ollama', 'QLoRA', 'WebLLM', 'HuggingFace Transformers', 'Transformers.js'],
    familiar: ['vLLM'],
  },
  {
    name: 'Models Worked With',
    icon: Cpu,
    skills: ['Gemma 4', 'DeepSeek', 'Qwen', 'Llama', 'Mistral', 'Phi-3 Mini', 'BioMedLM', 'Gemini API'],
  },
  {
    name: 'Vector DBs & RAG',
    icon: Database,
    skills: ['ChromaDB', 'Supabase pgvector', 'RAG pipelines', 'hybrid search (BM25 + vector)', 'LangChain Retrieval'],
  },
  {
    name: 'Voice AI',
    icon: Mic,
    skills: ['Whisper STT', 'Piper TTS', 'Kokoro TTS', 'Wav2Lip', 'SpeechBrain', 'Wav2Vec2'],
  },
  {
    name: 'Backend',
    icon: Server,
    skills: ['Python', 'FastAPI', 'Django', 'Flask', 'Celery', 'Express.js', 'Node.js'],
  },
  {
    name: 'Frontend',
    icon: LayoutTemplate,
    skills: ['React 18/19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Svelte', 'Three.js', 'Framer Motion'],
  },
  {
    name: 'DevOps & Infra',
    icon: Cloud,
    skills: ['Docker', 'Kubernetes', 'CI/CD', 'GitHub Actions', 'Vercel', 'Nginx', 'AWS', 'GCP'],
  },
];

const chip = 'inline-block rounded-md px-2 py-0.5 text-xs';

export default function Skills() {
  return (
    <Section id="skills" label="Technical skills">
      <SectionHeading>Skills</SectionHeading>
      <p className="-mt-4 mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500">
        <span className="inline-flex items-center gap-1.5">
          <span className={`${chip} border border-zinc-700 bg-black/30 text-zinc-300`}>solid</span> used in shipped or
          benchmarked work
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className={`${chip} border border-dashed border-zinc-700 text-zinc-500`}>dashed</span> working knowledge
        </span>
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {categories.map(({ name, icon: Icon, skills, familiar }) => (
          <div
            key={name}
            className="group rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-4 transition-colors duration-300 hover:border-accent/30 hover:bg-zinc-900/70"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-light" aria-hidden="true">
                <Icon className="size-4" strokeWidth={1.75} />
              </span>
              <h3 className="text-sm font-semibold text-zinc-200">{name}</h3>
            </div>
            <ul className="flex flex-wrap gap-1.5" aria-label={`${name} skills`}>
              {skills.map((s) => (
                <li key={s} className={`${chip} border border-zinc-800 bg-black/30 text-zinc-300 transition-colors group-hover:border-zinc-700`}>
                  {s}
                </li>
              ))}
              {familiar?.map((s) => (
                <li key={s} className={`${chip} border border-dashed border-zinc-700 text-zinc-500`} title="Working knowledge">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Additional: Databases, Languages */}
      <div className="mt-8 space-y-4">
        {[
          { title: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Supabase', 'SQLite', 'Redis', 'ChromaDB', 'IndexedDB'] },
          { title: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'C++', 'C', 'SQL', 'Bash'] },
        ].map((g) => (
          <div key={g.title}>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">{g.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((x) => (
                <li key={x} className="inline-block rounded-md border border-zinc-800/60 bg-zinc-900/40 px-2.5 py-1 text-xs text-zinc-400">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
