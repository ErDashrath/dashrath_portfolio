'use client';

import { useState, useEffect } from 'react';
import { Download, FileText, Mail } from 'lucide-react';
import TypeWriter from './TypeWriter';

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Hackathons', href: '#hackathons' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Writing', href: '#writing' },
  { label: 'Contact', href: '#contact' },
];

export default function Sidebar() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    document
      .querySelectorAll('section[id]')
      .forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-20">
      {/* ── Top ── */}
      <div>
        {/* Photo */}
        <div className="relative mb-5 h-28 w-28 lg:h-32 lg:w-32">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent to-accent-dark animate-pulse-glow opacity-40 blur-lg" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photo.jpeg"
            alt="Dashrath Parekar"
            width={144}
            height={144}
            className="relative rounded-full border-2 border-accent/30 object-cover w-full h-full"
          />
        </div>

        {/* Name */}
        <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
          <a href="/" aria-label="Dashrath Parekar – Home">
            Dashrath Parekar
          </a>
        </h1>

        <h2 className="mt-3 text-lg font-medium tracking-tight text-zinc-200">
          AI Engineer
        </h2>

        <div className="mt-2 h-6 text-sm">
          <TypeWriter
            strings={[
              'Agentic Systems',
              'RAG & Evals',
              'LLM Inference',
              'Voice AI',
              'Client Delivery',
            ]}
          />
        </div>

        <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
          Junior AI Developer at Magna Data, Pune. I build AI agents and
          assistants, deliver them to clients, and measure how well they work.
        </p>

        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-xs text-zinc-300">
          <span className="size-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(16,185,129,0.8)]" aria-hidden="true" />
          Open to AI Engineer roles · Pune, India
        </p>

        {/* Nav */}
        <nav className="mt-10 hidden lg:block" aria-label="In-page jump links">
          <ul className="space-y-3">
            {navItems.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className={`group flex items-center gap-3 text-xs font-semibold uppercase tracking-widest transition-all duration-200 ${
                    active === n.href.slice(1)
                      ? 'text-accent-light'
                      : 'text-zinc-500 hover:text-zinc-200'
                  }`}
                >
                  <span
                    className={`h-px transition-all duration-200 ${
                      active === n.href.slice(1)
                        ? 'w-16 bg-accent-light'
                        : 'w-8 bg-zinc-700 group-hover:w-16 group-hover:bg-zinc-300'
                    }`}
                  />
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* ── Bottom ── */}
      <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3">
        {/* Primary actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-black transition-colors hover:bg-accent-light"
          >
            <FileText className="size-4" aria-hidden="true" />
            View résumé
          </a>
          <a
            href="mailto:er.dashrath.dev@gmail.com"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-700 px-4 text-sm font-medium text-zinc-200 transition-colors hover:border-accent/50 hover:text-accent-light"
          >
            <Mail className="size-4" aria-hidden="true" />
            Email me
          </a>
          <a
            href="/resume.pdf"
            download="Dashrath_Parekar_Resume.pdf"
            className="grid size-10 place-items-center rounded-lg border border-zinc-800 text-zinc-400 transition-colors hover:border-accent/40 hover:text-accent"
            aria-label="Download résumé PDF"
            title="Download résumé PDF"
          >
            <Download className="size-4" aria-hidden="true" />
          </a>
        </div>

        {/* Socials */}
        <ul className="-ml-2.5 flex items-center gap-1" aria-label="Social links">
          <li>
            <a
              href="https://github.com/ErDashrath"
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-10 place-items-center rounded-lg text-zinc-500 transition-colors hover:bg-white/5 hover:text-zinc-100"
              aria-label="GitHub (opens in new tab)"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/dashrath-parekar-7863a1266/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-10 place-items-center rounded-lg text-zinc-500 transition-colors hover:bg-white/5 hover:text-zinc-100"
              aria-label="LinkedIn (opens in new tab)"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            </a>
          </li>
          <li>
            <a
              href="https://medium.com/@dasharathparekar2002"
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-10 place-items-center rounded-lg text-zinc-500 transition-colors hover:bg-white/5 hover:text-zinc-100"
              aria-label="Medium (opens in new tab)"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" /></svg>
            </a>
          </li>
          <li>
            <a
              href="https://dashraththinks.substack.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-10 place-items-center rounded-lg text-zinc-500 transition-colors hover:bg-white/5 hover:text-zinc-100"
              aria-label="Substack (opens in new tab)"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" /></svg>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
