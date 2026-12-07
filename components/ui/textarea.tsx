import { forwardRef, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { fieldClass } from './input';

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return <textarea ref={ref} className={cn(fieldClass, 'py-3', className)} {...props} />;
  },
);

Textarea.displayName = 'Textarea';
