'use client';

import Section, { SectionHeading } from '@/components/Section';

// Every number here has a source in ~/Magna/portfolio-research/ACHIEVEMENTS.md.
const featured = [
  {
    title: 'Magna Harness — AI Coding Agent',
    description:
      'Magna Data’s AI coding agent, in the same category as Claude Code or Cursor. In our own run of Terminal-Bench 2.1 (same AI model and 87 tasks as Hugging Face’s Harness Leaderboard; not an official entry) it solved 75.9% of tasks: #15 of 41 setups, 2.6 points from first place, at the 2nd-lowest cost (about 2 cents a task). Runs commands in a locked-down sandbox; API keys never enter it.',
    tech: ['Python 3.12', 'MCP', 'bubblewrap', 'prompt caching', 'Svelte 5'],
    live: null,
    github: null,
    badge: 'Magna Data · Designer & main developer',
    metrics: [{ value: '75.9%', label: 'tasks solved (own run, #15 of 41)' }, { value: '2nd', label: 'lowest cost of 41 setups' }],
  },
  {
    title: 'Private Data Assistant — Financial-Services Client',
    description:
      'I met the client’s data team, listed the requests they handle every day, and built a pilot assistant that turns plain-English questions into read-only SQL. It runs on a replica of their database with synthetic data, which can run 21 of their 23 real requests. Answer accuracy is still being improved. Local model, 24 MCP tools, role-based access and an audit log.',
    tech: ['Gemma 4 E4B', 'MCP', 'FastAPI', 'PostgreSQL', 'llama.cpp', 'Svelte'],
    live: null,
    github: null,
    badge: 'Client pilot · Built solo',
    metrics: [{ value: '21 / 23', label: 'real requests the replica can run' }, { value: '24', label: 'MCP tools, role-checked' }],
  },
  {
    title: 'ERP Voice Assistant — Ask Your ERP Out Loud',
    description:
      'A voice-to-voice agent inside ERPNext (team project). Ask a question out loud: the agent searches the ERP records, speaks the answer sentence by sentence and shows the matching data in tables on screen. You can interrupt it mid-reply. I built the voice pipeline and most of the assistant’s interface; teammates built most of the ERP search tools.',
    tech: ['FastAPI', 'WebSockets', 'React', 'Web Speech API', 'LangChain', 'ERPNext'],
    live: null,
    github: null,
    badge: 'Magna Data · Team Project',
  },
  {
    title: 'MindScribe — Private AI Journaling Companion',
    description:
      'A mental-health journaling companion that remembers past conversations without sending anything to a server. Hybrid search on the device (keywords + meaning, rank fusion, reranking), and automatic search-quality tests (Recall@k, MRR, nDCG) in CI that block a release if quality drops. Formerly EchoLearn.',
    tech: ['React', 'TypeScript', 'Tauri 2 / Rust', 'WebLLM', 'llama.cpp', 'Transformers.js', 'Whisper'],
    live: 'https://echo-learn-one.vercel.app/',
    github: 'https://github.com/ErDashrath/MindScribe',
    badge: 'Major Project · Open Source',
  },
  {
    title: 'Fast AI on a 4 GB Laptop GPU',
    description:
      'Tuned speed-ups already built into llama.cpp (multi-token-prediction speculative decoding and KV-cache quantisation) for Google’s Gemma 4: answers 1.91× faster (30.2 → 57.7 tokens/s, 12 runs per setting) and 5× more text at once (8K → 40K tokens) on a Quadro T2000. Written up as a technical report.',
    tech: ['llama.cpp', 'GGUF', 'Gemma 4 E4B', 'Python'],
    live: null,
    github: null,
    badge: 'Magna Data · Research & Build',
    metrics: [{ value: '1.91×', label: 'faster answers' }, { value: '5×', label: 'more text at once' }],
  },
  {
    title: 'SatyaSwara — AI Voice Scam Detection',
    description:
      'Production API detecting AI-generated voice scams in <200ms response time. Built to combat hyper-realistic synthetic speech with global model loading, memory-safe 4s truncation, and dynamic confidence scoring.',
    tech: ['FastAPI', 'HuggingFace', 'librosa', 'PyTorch'],
    live: null,
    github: 'https://github.com/ErDashrath/SatyaSwara',
    badge: '🏆 Top 2% — India AI Buildathon (10,000+ teams)',
    metrics: [{ value: '<200 ms', label: 'response time' }],
  },
];

export default function FeaturedProjects() {
  return (
    <Section id="projects" label="Featured projects">
      <SectionHeading>Featured Projects</SectionHeading>
      <div className="space-y-5">
        {featured.map((p, i) => (
          <div
            key={p.title}
            className="group relative rounded-xl border border-zinc-800/50 bg-zinc-900/40 p-5 transition-all duration-300 hover:border-accent/30 hover:bg-zinc-900/70 hover:shadow-[0_0_40px_-12px_rgba(16,185,129,0.15)]"
          >
            {/* Badge */}
            <div className="mb-3 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent-light">
              {p.badge}
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold leading-tight text-zinc-100">
              {p.title}
            </h3>

            {/* Description */}
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {p.description}
            </p>

            {/* Key numbers */}
            {p.metrics && (
              <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-3 border-t border-zinc-800/60 pt-4">
                {p.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col-reverse">
                    <dt className="text-xs text-zinc-500">{m.label}</dt>
                    <dd className="font-mono text-lg font-semibold tabular-nums text-accent-light">{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Links */}
            <div className="mt-3 flex items-center gap-4">
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-accent transition-colors"
                  aria-label={`GitHub for ${p.title} (opens in new tab)`}
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                  Code
                </a>
              )}
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-accent transition-colors"
                  aria-label={`Live demo for ${p.title} (opens in new tab)`}
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Demo
                </a>
              )}
            </div>

            {/* Tech */}
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
              {p.tech.map((t) => (
                <li key={t}>
                  <span className="inline-block rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent-light/80">
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
