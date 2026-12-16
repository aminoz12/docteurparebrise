'use client';

import { reportWhatsappClick } from '@/lib/gtag';
import { whatsappUrl } from '@/lib/siteConfig';

type WhatsAppLinkProps = Omit<React.ComponentProps<'a'>, 'href' | 'target' | 'rel'> & {
  /** Which button this is (float, footer, faq, contact, service, booking), reported with the click. */
  placement: string;
};

/**
 * WhatsApp chat link that reports the click to GA4 / GTM and, once its label is
 * set, the Google Ads "Clic WhatsApp" conversion. Use this instead of a raw
 * <a href={whatsappUrl}> so every WhatsApp button is tracked.
 */
export function WhatsAppLink({ placement, children, onClick, ...props }: WhatsAppLinkProps) {
  return (
    <a
      {...props}
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        reportWhatsappClick(placement);
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
