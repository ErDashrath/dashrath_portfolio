'use client';

import Section, { SectionHeading } from '@/components/Section';

const jobs = [
  {
    period: 'Aug 2026 — Present',
    title: 'Junior AI Developer',
    company: 'Magna Data',
    url: null,
    bullets: [
      'Designed and built most of Magna Harness, our AI coding agent (2-person team). In our own run of a public coding-agent benchmark (Terminal-Bench 2.1) it solved 75.9% of tasks: #15 of 41 setups, 2.6 points from first place, at the 2nd-lowest cost',
      'Gathered requirements directly with a financial-services client, then built a pilot of their private AI data assistant alone, on a database replica that can run 21 of their 23 real requests',
      'Made AI answers 1.91× faster and fit 5× more text on a 4 GB laptop GPU by tuning speed-ups built into llama.cpp for Google’s Gemma 4; wrote it up as a technical report',
      'Built the voice pipeline and most of the interface of a voice-to-voice ERP assistant (team project): ask out loud, it searches the ERP, speaks the answer and shows the data in tables',
    ],
    tech: ['Python', 'MCP', 'llama.cpp', 'Gemma 4', 'FastAPI', 'PostgreSQL', 'bubblewrap', 'Svelte'],
  },
  {
    period: 'Ongoing',
    title: 'Freelance AI Engineer',
    company: 'Independent',
    url: null,
    bullets: [
      'I work directly with my own clients: scope what they need, build it and hand it over. Clients are not named here',
    ],
    tech: ['Python', 'FastAPI', 'Next.js'],
  },
  {
    period: 'Jul 2025 — Jul 2026',
    title: 'AI Engineer Intern',
    company: 'HealthFirst Priority',
    url: 'https://frontend-hfp.vercel.app/',
    bullets: [
      'Built a real-time AI phone agent that listens, answers and can be interrupted (FastAPI, WebSockets, Twilio/Telnyx, Whisper)',
      'Fine-tuned small open models (3B+ and smaller) with LoRA/QLoRA for SQL, finance and other tasks',
      'Built question-answering over company documents (LangChain RAG) and researched federated learning',
      'Deployed GPU-backed services on AWS and DigitalOcean with PostgreSQL',
    ],
    tech: ['QLoRA', 'LangChain', 'FastAPI', 'WebSockets', 'Whisper', 'Twilio', 'AWS'],
  },
  {
    period: '2024',
    title: 'Web Development Intern',
    company: 'Oasis Infobyte',
    url: null,
    bullets: [
      'Delivered 3 production frontend projects: landing pages, portfolio, interactive calculator',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    period: '2024',
    title: 'Web Development Intern',
    company: 'CodSoft',
    url: null,
    bullets: [
      'Built 3 responsive frontend applications focusing on UI/UX and interactivity',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
];

export default function Experience() {
  return (
    <Section id="experience" label="Work experience">
      <SectionHeading>Experience</SectionHeading>
      <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[5px] before:top-6 before:w-px before:bg-zinc-800">
        {jobs.map((job, i) => {
          const current = /present|ongoing/i.test(job.period);
          return (
          <li key={i} className="relative pl-6">
            {/* Timeline dot */}
            <span
              aria-hidden="true"
              className={`absolute left-0 top-[1.4rem] size-[11px] rounded-full border-2 ${
                current ? 'border-accent bg-accent/40 shadow-[0_0_10px_rgba(16,185,129,0.55)]' : 'border-zinc-700 bg-[#0a0a0a]'
              }`}
            />
          <div className="group relative grid pb-1 sm:grid-cols-8 sm:gap-8 md:gap-4 transition-all rounded-lg p-4 hover:bg-white/[0.03]">
            {/* Date */}
            <div className="sm:col-span-2 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-zinc-500 sm:mb-0">
              {job.period}
              {current && (
                <span className="mt-1.5 block w-fit rounded-full bg-accent/10 px-2 py-0.5 text-[10px] tracking-wider text-accent-light">
                  Current
                </span>
              )}
            </div>

            {/* Content */}
            <div className="sm:col-span-6">
              <h3 className="font-medium leading-snug text-zinc-200">
                {job.title} &middot;{' '}
                {job.url ? (
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors inline-flex items-center gap-1"
                  >
                    {job.company}
                    <svg
                      className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                ) : (
                  <span>{job.company}</span>
                )}
              </h3>

              <ul className="mt-2 space-y-1.5 text-sm text-zinc-400 leading-relaxed">
                {job.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/60" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>

              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies used">
                {job.tech.map((t) => (
                  <li key={t}>
                    <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent-light">
                      {t}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </li>
          );
        })}
      </ol>
    </Section>
  );
}
