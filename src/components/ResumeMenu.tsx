'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Download, FileText } from 'lucide-react';

const file = (name: string) => `/resumes/Dashrath_Parekar_${name}.pdf`;

// The first one is the main résumé: "View résumé" opens it directly.
const resumes = [
  { role: 'AI Engineer', href: '/resume.pdf', save: 'Dashrath_Parekar_AI_Engineer.pdf' },
  { role: 'Agentic AI Engineer', href: file('Agentic_AI_Engineer') },
  { role: 'AI Automation Engineer', href: file('AI_Automation_Engineer') },
  { role: 'LLM Inference Engineer', href: file('LLM_Inference_Engineer') },
  { role: 'Forward Deployed AI Engineer', href: file('Forward_Deployed_AI_Engineer') },
  { role: 'All in one', href: file('All_in_One') },
];

export default function ResumeMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    const onOutside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
    };
  }, [open]);

  return (
    <div ref={root} className="relative inline-flex">
      <a
        href={resumes[0].href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-10 items-center gap-2 rounded-l-lg bg-accent px-4 text-sm font-semibold text-black transition-colors hover:bg-accent-light"
      >
        <FileText className="size-4" aria-hidden="true" />
        View résumé
      </a>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="resume-menu"
        aria-label="Résumés by role"
        title="Résumés by role"
        onClick={() => setOpen((o) => !o)}
        className="grid h-10 w-10 place-items-center rounded-r-lg border-l border-black/25 bg-accent text-black transition-colors hover:bg-accent-light"
      >
        <ChevronDown className={`size-4 transition-transform ${open ? '' : 'rotate-180'}`} aria-hidden="true" />
      </button>

      {open && (
        <ul
          id="resume-menu"
          aria-label="Résumés by role"
          className="absolute bottom-full left-0 z-30 mb-2 w-80 max-w-[calc(100vw-3rem)] rounded-lg border border-zinc-700 bg-zinc-900 p-1 shadow-xl shadow-black/50"
        >
          {resumes.map(({ role, href, save }) => (
            <li key={href} className="flex items-center">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 min-w-0 flex-1 items-center rounded-md px-3 text-sm text-zinc-200 transition-colors hover:bg-white/5 hover:text-accent-light"
              >
                {role}
              </a>
              <a
                href={href}
                download={save ?? ''}
                aria-label={`Download ${role} résumé`}
                title="Download PDF"
                className="grid size-10 shrink-0 place-items-center rounded-md text-zinc-400 transition-colors hover:bg-white/5 hover:text-accent-light"
              >
                <Download className="size-4" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
