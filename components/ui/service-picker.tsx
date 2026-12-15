'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown, Wrench, type AppIcon } from '@/components/ui/app-icons';
import { cn } from '@/lib/utils';

export type PickerOption = { value: string; label: string; icon: AppIcon };

/**
 * Drop-down list styled like the text fields (a native <select> can't show icons
 * or match the design). Accessible listbox: the button toggles it; arrow keys,
 * Home/End, Enter/Space, Escape and Tab work; a click outside closes it.
 */
export function ServicePicker({
  id,
  labelId,
  value,
  onChange,
  options,
  placeholder = 'Choisir un service',
  invalid = false,
}: {
  id: string;
  /** id of the visible <label>, so the button and the list are announced with it. */
  labelId: string;
  value: string;
  onChange: (value: string) => void;
  options: PickerOption[];
  placeholder?: string;
  /** Red border when the form was sent without a choice. */
  invalid?: boolean;
}) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);

  const selected = options.find((option) => option.value === value);
  const SelectedIcon = selected?.icon ?? Wrench;

  // Close on a click or tap outside.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  // When the list opens, focus it so the arrow keys work, and keep the highlighted option in view.
  useEffect(() => {
    if (open) listRef.current?.focus();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${highlighted}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [open, highlighted]);

  function openList() {
    const current = options.findIndex((option) => option.value === value);
    setHighlighted(current >= 0 ? current : 0);
    setOpen(true);
  }

  function choose(index: number) {
    onChange(options[index].value);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function onButtonKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault();
      openList();
    }
  }

  function onListKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const last = options.length - 1;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setHighlighted((i) => Math.min(i + 1, last));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setHighlighted((i) => Math.max(i - 1, 0));
        break;
      case 'Home':
        event.preventDefault();
        setHighlighted(0);
        break;
      case 'End':
        event.preventDefault();
        setHighlighted(last);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        choose(highlighted);
        break;
      case 'Escape':
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
        break;
      case 'Tab':
        setOpen(false);
        break;
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${labelId} ${id}`}
        aria-invalid={invalid || undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onButtonKeyDown}
        className={cn(
          'flex h-12 w-full items-center gap-3 rounded-xl border-2 bg-white pl-3.5 pr-3 text-left text-base transition',
          'focus:outline-none focus-visible:border-primary',
          open ? 'border-primary' : invalid ? 'border-primary' : 'border-neutral-200 hover:border-neutral-300',
        )}
      >
        <SelectedIcon
          className={cn('h-5 w-5 shrink-0', selected ? 'text-primary' : 'text-neutral-400')}
          aria-hidden="true"
        />
        <span className={cn('min-w-0 flex-1 truncate', selected ? 'font-semibold text-neutral-900' : 'text-neutral-400')}>
          {selected?.label ?? placeholder}
        </span>
        <ChevronDown
          className={cn('h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={labelId}
          aria-activedescendant={`${listId}-${highlighted}`}
          onKeyDown={onListKeyDown}
          className="absolute inset-x-0 top-full z-30 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-1.5 shadow-large focus:outline-none"
        >
          {options.map((option, index) => {
            const Icon = option.icon;
            const isSelected = option.value === value;
            return (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                data-index={index}
                role="option"
                aria-selected={isSelected}
                onPointerMove={() => setHighlighted(index)}
                onClick={() => choose(index)}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-[15px] text-neutral-900',
                  index === highlighted && 'bg-accent-light',
                )}
              >
                <span
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
                    isSelected ? 'bg-neutral-900 text-accent' : 'bg-accent text-neutral-900',
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className={cn('flex-1', isSelected && 'font-bold')}>{option.label}</span>
                {isSelected && <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
