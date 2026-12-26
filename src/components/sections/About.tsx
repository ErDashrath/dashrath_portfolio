'use client';

import Section, { SectionHeading } from '@/components/Section';

// Every number here has a source in ~/Magna/portfolio-research/ACHIEVEMENTS.md.
const stats = [
  { value: '75.9%', label: 'Coding-agent benchmark (own run)' },
  { value: '21 / 23', label: 'Client requests my database replica can run' },
  { value: '1.91×', label: 'Faster AI on a 4 GB GPU' },
  { value: '1.5 yrs', label: 'In AI roles' },
];

export default function About() {
  return (
    <Section id="about" label="About me">
      <SectionHeading>About</SectionHeading>
      <div className="space-y-4 text-zinc-400 leading-relaxed">
        <p>
          I&rsquo;m a{' '}
          <span className="text-zinc-200 font-medium">Junior AI Developer at Magna Data</span> in Pune. I build AI
          agents and assistants that write and fix code, answer questions from a company&rsquo;s data, and take phone
          calls. Before Magna, I spent a year as an AI Engineer Intern at{' '}
          <a
            href="https://frontend-hfp.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-200 hover:text-accent transition-colors font-medium"
          >
            HealthFirst Priority
          </a>
          , building a real-time AI phone agent and fine-tuning small open
          models for SQL, finance and other tasks.
        </p>
        <p>
          Most of my work sits between the AI model and the product:{' '}
          <span className="text-zinc-200 font-medium">
            connecting AI to the systems a business already runs, keeping it safe, and making it fast and cheap
          </span>{' '}
          enough to use every day. I designed and built most of{' '}
          <span className="text-zinc-200">Magna Harness</span>, our AI coding agent, and built a pilot private data
          assistant for a financial-services client. I also tuned Google&rsquo;s Gemma 4 to run{' '}
          <span className="text-zinc-200">1.91× faster on an ordinary laptop GPU</span>.
        </p>
        <p>
          I work directly with clients, at Magna Data and as a freelancer, to understand what they need. I measure
          what I build and write down what did not work as well as what did. Outside work, I{' '}
          <a
            href="https://dashraththinks.substack.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-200 hover:text-accent transition-colors font-medium"
          >
            write about consciousness and philosophy
          </a>{' '}
          on Substack.
        </p>
        {/* Key stats */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg border border-zinc-800/50 bg-zinc-900/30 p-3 text-center">
              <div className="text-xl font-bold text-accent tabular-nums">{s.value}</div>
              <div className="mt-1 text-xs text-zinc-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
