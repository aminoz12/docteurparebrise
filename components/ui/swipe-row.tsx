'use client';

import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Below md: the items sit side by side in one row, one per screen with the next
 * one peeking out, swiped horizontally (scroll-snap), with dots underneath, so
 * phones don't scroll through a long stack of cards. From md the list takes the
 * section's own grid: pass those classes md:-prefixed through `className`.
 * Items style themselves for phones with max-md: classes (rounded corners, border).
 */
const MOBILE_ROW = cn(
  'max-md:flex max-md:snap-x max-md:snap-mandatory max-md:gap-3 max-md:overflow-x-auto max-md:pb-1',
  // Bleed to the screen edges so the peeking card isn't cut by the page padding.
  'max-sm:-mx-4 max-sm:px-4 max-sm:scroll-px-4 sm:max-md:-mx-6 sm:max-md:px-6 sm:max-md:scroll-px-6',
  '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
  'max-md:[&>*]:w-[86%] max-md:[&>*]:shrink-0 max-md:[&>*]:snap-start',
);

/** After the visitor touches the row, auto-advance waits this long before resuming. */
const RESUME_AFTER_TOUCH_MS = 8000;

export function SwipeRow({
  as = 'ul',
  label,
  className,
  tone = 'light',
  autoPlayMs,
  children,
}: {
  as?: 'ul' | 'ol' | 'div';
  /** Accessible name of the list, also used for the dots. */
  label: string;
  className?: string;
  /** 'dark' for black sections: lighter inactive dots. */
  tone?: 'light' | 'dark';
  /**
   * Phones only: move to the next item every N ms, looping back to the first.
   * Runs only while the row is on screen, pauses when the visitor touches it,
   * and never with reduced motion.
   */
  autoPlayMs?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const count = Children.count(children);
  const [active, setActive] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [held, setHeld] = useState(false);
  const resumeTimer = useRef<number | undefined>(undefined);
  // Rendered as ul, ol or div; typed as ul for the ref.
  const Tag = as as 'ul';

  useEffect(() => {
    const list = ref.current;
    if (!autoPlayMs || !list) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.5,
    });
    observer.observe(list);
    return () => {
      observer.disconnect();
      window.clearTimeout(resumeTimer.current);
    };
  }, [autoPlayMs]);

  // Re-armed after every move (active changes when the scroll lands).
  useEffect(() => {
    if (!autoPlayMs || !onScreen || held || count < 2) return;
    if (!window.matchMedia('(max-width: 767.98px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => goTo(active + 1 >= count ? 0 : active + 1), autoPlayMs);
    return () => window.clearTimeout(id);
  }, [autoPlayMs, onScreen, held, active, count]);

  function holdAutoPlay() {
    if (!autoPlayMs) return;
    setHeld(true);
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setHeld(false), RESUME_AFTER_TOUCH_MS);
  }

  function step(list: HTMLElement) {
    const items = list.children;
    if (items.length < 2) return list.clientWidth;
    return (items[1] as HTMLElement).offsetLeft - (items[0] as HTMLElement).offsetLeft;
  }

  function handleScroll() {
    const list = ref.current;
    if (!list) return;
    const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 4;
    setActive(atEnd ? count - 1 : Math.round(list.scrollLeft / step(list)));
  }

  function goTo(index: number) {
    const list = ref.current;
    if (!list) return;
    list.scrollTo({ left: index * step(list), behavior: 'smooth' });
  }

  return (
    <>
      <Tag
        ref={ref}
        aria-label={label}
        onScroll={handleScroll}
        onPointerDown={holdAutoPlay}
        className={cn(MOBILE_ROW, className)}
      >
        {children}
      </Tag>
      {count > 1 && (
        <div className="mt-4 flex justify-center gap-2 md:hidden" role="group" aria-label={`${label} : navigation`}>
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                holdAutoPlay();
                goTo(i);
              }}
              aria-label={`Afficher ${i + 1} sur ${count}`}
              aria-current={active === i ? 'true' : undefined}
              className={cn(
                'h-2.5 rounded-full transition-all duration-300',
                active === i
                  ? 'w-7 bg-primary'
                  : tone === 'dark'
                    ? 'w-2.5 bg-white/30'
                    : 'w-2.5 bg-neutral-300',
              )}
            />
          ))}
        </div>
      )}
    </>
  );
}
