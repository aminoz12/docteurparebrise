'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Plus } from '@/components/ui/app-icons';
import { cn } from '@/lib/utils';
import type { FaqItem } from '@/lib/faq';

/**
 * Accessible accordion: one white panel with dividers; each question has a
 * red number, and the open one gets a pale-yellow background with a yellow
 * edge. Every answer is rendered in the server HTML (collapsed ones are
 * clipped to height 0), so crawlers that don't run JavaScript still read the
 * full Q&A.
 */
export function FaqAccordion({
  items,
  defaultOpenId = null,
}: {
  items: FaqItem[];
  defaultOpenId?: string | null;
}) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const reduceMotion = useReducedMotion();

  return (
    <div className="divide-y divide-neutral-200 overflow-hidden rounded-3xl border border-neutral-200 bg-white">
      {items.map((item, index) => {
        const isOpen = item.id === openId;
        const buttonId = `faq-button-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            id={`faq-${item.id}`}
            className={cn(
              'border-l-4 transition-colors',
              isOpen ? 'border-l-accent bg-accent-light' : 'border-l-transparent',
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className={cn(
                  'flex w-full items-center gap-4 px-5 py-5 text-left transition-colors md:px-6',
                  !isOpen && 'hover:bg-neutral-50',
                )}
              >
                <span
                  className="w-7 shrink-0 font-display text-xl font-extrabold leading-none text-primary"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 text-base font-bold text-neutral-900 md:text-lg">
                  {item.question}
                </span>
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition',
                    isOpen ? 'rotate-45 bg-neutral-900 text-accent' : 'bg-neutral-100 text-neutral-700',
                  )}
                  aria-hidden="true"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>

            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              initial={false}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <p className="faq-answer pb-6 pl-16 pr-6 text-sm leading-relaxed text-neutral-700 md:pl-[4.25rem] md:pr-14 md:text-base">
                {item.answer}
              </p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
