'use client';

import { reportCallConversion } from '@/lib/gtag';
import { siteConfig } from '@/lib/siteConfig';

type CallLinkProps = Omit<React.ComponentProps<'a'>, 'href'>;

/**
 * Phone link ("tel:") that reports the Google Ads direct-call conversion.
 * Use this instead of a raw <a href="tel:…"> so every call CTA is tracked.
 */
export function CallLink({ children, onClick, ...props }: CallLinkProps) {
  return (
    <a
      {...props}
      href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
      onClick={(event) => {
        reportCallConversion();
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
