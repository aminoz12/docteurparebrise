'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { processSteps } from '@/lib/process-steps';
import { cn } from '@/lib/utils';

/** Each stacked card sits this many px to the right of the one under it, so its edge shows. */
const STACK_OFFSET = 10;
/** Page scroll (in vh) that brings in one card. */
const SCROLL_PER_STEP = 40;

/**
 * Phones only: the whole "Comment ça marche" section pins under the sticky
 * header and fills the screen (title, cards, counter, button), so there is
 * never blank space while it is pinned. While the visitor scrolls, each next
 * yellow card slides in from the right and lands on the previous one, which
 * shrinks a little and keeps its left edge visible. Once the last card has
 * landed the section scrolls away normally.
 */
export function StepStack({
  header,
  footer,
  className,
}: {
  header: ReactNode;
  footer: ReactNode;
  className?: string;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const count = processSteps.length;

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const sticky = stickyRef.current;
    if (!wrapper || !sticky) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const pinnedAt = parseFloat(getComputedStyle(sticky).top) || 0;
      // The scroll distance is the spacer under the pinned panel.
      const distance = wrapper.offsetHeight - sticky.offsetHeight;
      const scrolled = pinnedAt - wrapper.getBoundingClientRect().top;
      const progress = distance > 0 ? Math.min(Math.max(scrolled / distance, 0), 1) : 0;
      // 0 → first card alone, count - 1 → all cards stacked.
      const t = progress * (count - 1);

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const arrived = i === 0 ? 1 : Math.min(Math.max(t - (i - 1), 0), 1);
        const coveredBy = Math.min(Math.max(t - i, 0), count - 1 - i);
        const x = (1 - arrived) * (card.offsetWidth + 24) + i * STACK_OFFSET;
        card.style.transform = `translateX(${x}px) scale(${1 - coveredBy * 0.04})`;
      });
      setCurrent(Math.min(count - 1, Math.round(t)));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  return (
    <div ref={wrapperRef} className={className}>
      {/* top-16 = the 4rem sticky header; the panel fills the rest of the screen */}
      <div
        ref={stickyRef}
        className="sticky top-16 flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden bg-white py-6"
      >
        <div className="container-page">
          {header}

          <ol className="grid">
            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.title}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  // Before the script runs: first card in place, the others waiting off to the right.
                  style={{
                    transform: i === 0 ? undefined : `translateX(calc(100% + ${24 + i * STACK_OFFSET}px))`,
                    width: `calc(100% - ${(count - 1) * STACK_OFFSET}px)`,
                  }}
                  className="origin-left rounded-3xl border border-accent-dark/40 bg-accent p-6 shadow-[-8px_0_20px_rgba(0,0,0,0.14)] will-change-transform [grid-area:1/1]"
                >
                  <span className="font-display text-4xl font-extrabold leading-none text-primary">
                    {step.number}
                  </span>
                  <Icon className="mt-5 h-6 w-6 text-neutral-900" aria-hidden="true" />
                  <h3 className="card-title mt-3">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-800">{step.description}</p>
                </li>
              );
            })}
          </ol>

          <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Étape {current + 1} / {count}
            </span>
            <span className="flex gap-1.5">
              {processSteps.map((step, i) => (
                <span
                  key={step.title}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300',
                    i <= current ? 'w-6 bg-primary' : 'w-3 bg-neutral-300',
                  )}
                />
              ))}
            </span>
          </div>

          {footer}
        </div>
      </div>

      <div aria-hidden="true" style={{ height: `${(count - 1) * SCROLL_PER_STEP}vh` }} />
    </div>
  );
}
