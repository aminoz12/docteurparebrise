import { WhatsAppIcon } from '@/components/ui/icons';
import { WhatsAppLink } from '@/components/analytics/whatsapp-link';

/**
 * Compact WhatsApp shortcut. No auto-opening bubble, no pulse ring: it must never hide content.
 * --consent-h lifts it above the cookie bar while that is open.
 */
export function WhatsAppFloat() {
  return (
    <WhatsAppLink
      placement="float"
      aria-label="Nous écrire sur WhatsApp"
      className="fixed bottom-[calc(1rem+var(--consent-h,0px))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-large transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 md:bottom-[calc(1.5rem+var(--consent-h,0px))] md:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </WhatsAppLink>
  );
}
