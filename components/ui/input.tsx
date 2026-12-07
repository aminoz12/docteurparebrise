import { forwardRef, InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export const fieldClass =
  'w-full rounded-xl border-2 border-neutral-200 bg-white px-4 text-base text-neutral-900 transition placeholder:text-neutral-400 focus:border-primary focus:outline-none aria-[invalid=true]:border-primary disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-500';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return <input ref={ref} className={cn(fieldClass, 'h-12', className)} {...props} />;
  },
);

Input.displayName = 'Input';
