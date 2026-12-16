'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, Calendar } from '@/components/ui/app-icons';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/lib/siteConfig';
import { buttonClass } from '@/lib/button-styles';
import { CallLink } from '@/components/analytics/call-link';

const navItems = [
  { href: '/services', label: 'Services' },
  { href: '/rendez-vous', label: 'Rendez-vous' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname === `${href}/`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/95 text-white shadow-md backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-[72px]">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg"
          aria-label={`${siteConfig.name} – accueil`}
        >
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={581}
            height={190}
            priority
            className="h-11 w-auto md:h-12"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={cn(
                'rounded-full px-3.5 py-2 text-sm font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-white',
                isActive(item.href) && 'bg-white/10 text-white',
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-3">
          <CallLink
            className={buttonClass({ variant: 'onDark', size: 'sm', className: 'hidden md:inline-flex' })}
          >
            <Phone className="h-4 w-4" />
            Appeler
          </CallLink>
          <Link
            href="/rendez-vous"
            className={buttonClass({ size: 'sm', className: 'hidden md:inline-flex' })}
          >
            <Calendar className="h-4 w-4" />
            Prendre rendez-vous
          </Link>

          {/* Mobile: direct call + menu */}
          <CallLink
            aria-label="Appeler Docteur Pare-Brise"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-md md:hidden"
          >
            <Phone className="h-5 w-5" />
          </CallLink>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-neutral-950 md:hidden"
          >
            <nav aria-label="Navigation mobile" className="container-page flex flex-col py-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'rounded-xl px-4 py-3 text-base font-semibold text-white/85 transition hover:bg-white/10 hover:text-white',
                    isActive(item.href) && 'bg-white/10 text-white',
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4">
                <Link href="/rendez-vous" className={buttonClass({ className: 'w-full' })}>
                  <Calendar className="h-5 w-5" />
                  Prendre rendez-vous
                </Link>
                <CallLink className={buttonClass({ variant: 'onDark', className: 'w-full' })}>
                  <Phone className="h-5 w-5" />
                  {siteConfig.phone}
                </CallLink>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
