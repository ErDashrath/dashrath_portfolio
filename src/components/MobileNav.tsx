'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from './Sidebar';

// Top bar for screens below `lg`, where the sidebar's section links are hidden.
export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="fixed inset-x-0 top-0 z-40 border-b border-zinc-800/60 bg-[#0a0a0a]/85 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex h-14 max-w-screen-xl items-center justify-between px-6 md:px-12">
        <a href="/" className="font-mono text-sm text-zinc-200" aria-label="Dashrath Parekar – Home">
          dashrath<span className="text-accent">.</span>parekar
        </a>
        <div className="flex items-center gap-2">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center rounded-lg border border-accent/30 bg-accent/5 px-3 text-xs font-medium text-accent"
          >
            Résumé
          </a>
          <button
            ref={button}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-lg text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" ref={panel} aria-label="Sections" className="mx-auto max-w-screen-xl border-t border-zinc-800/60 px-6 pb-4 md:px-12">
          <ul className="grid grid-cols-2 gap-1 pt-2">
            {navItems.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-xs font-semibold uppercase tracking-widest text-zinc-400 transition-colors hover:bg-white/5 hover:text-accent-light"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
