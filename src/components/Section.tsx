'use client';

import { ReactNode, useEffect, useRef } from 'react';

interface Props {
  id: string;
  label: string;
  children: ReactNode;
}

// Content is visible in the HTML by default. With JavaScript, a section that
// starts below the fold rises in once when it scrolls into view; one already on
// screen is never hidden. Reduced motion skips the effect.
export default function Section({ id, label, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The section box never moves (so anchor jumps land correctly); only the
    // inner wrapper is offset while waiting to reveal.
    const el = ref.current;
    const box = inner.current;
    if (!el || !box || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    box.classList.add('reveal-pending');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          box.classList.remove('reveal-pending');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      aria-label={label}
      className="mb-16 scroll-mt-20 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    >
      <div ref={inner} className="reveal">
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-sm font-semibold uppercase tracking-widest text-accent mb-8 flex items-center gap-3">
      <span className="h-px w-8 bg-accent/50" aria-hidden="true" />
      {children}
    </h2>
  );
}
