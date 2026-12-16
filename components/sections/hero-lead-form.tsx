'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Droplets,
  HelpCircle,
  KeyRound,
  Phone,
  Sparkles,
  SunMedium,
  User,
  Wrench,
  type AppIcon,
} from '@/components/ui/app-icons';
import { openingHoursSummary, siteConfig } from '@/lib/siteConfig';
import { bookingServices } from '@/lib/booking';
import { reportLeadConversion } from '@/lib/gtag';
import { buttonClass } from '@/lib/button-styles';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ServicePicker, type PickerOption } from '@/components/ui/service-picker';
import { CallLink } from '@/components/analytics/call-link';

type Status = 'idle' | 'loading' | 'success' | 'error';

/** Sent when the visitor doesn't know which service they need; the API files callbacks without a service the same way. */
const UNKNOWN_SERVICE = 'À préciser';

/** Icons used on the services page; typed so a service added to lib/booking.ts needs one here. */
const serviceIcons: Record<(typeof bookingServices)[number], AppIcon> = {
  'Remplacement de pare-brise': Wrench,
  "Réparation d'impact": Droplets,
  'Vitres teintées': SunMedium,
  'Rénovation de phares': Sparkles,
  'Reproduction de clés': KeyRound,
};

const serviceOptions: PickerOption[] = [
  ...bookingServices.map((service) => ({ value: service, label: service, icon: serviceIcons[service] })),
  { value: UNKNOWN_SERVICE, label: 'Autre / je ne sais pas', icon: HelpCircle },
];

/** "+33 9 61 11 30 16" shown the French way: "09 61 11 30 16". */
const nationalPhone = siteConfig.phone.replace(/^\+33\s?/, '0');

/**
 * Hero callback card: name, phone and service, so it takes ten seconds to fill.
 * Everything else (insurance, workshop or home) is asked on the callback; the
 * full booking form with date and time stays on /rendez-vous.
 */
export function HeroLeadForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [serviceMissing, setServiceMissing] = useState(false);
  const [trap, setTrap] = useState(''); // honeypot — must stay empty
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    // The service list is not a native field, so the browser can't require it: check it here.
    if (!service) {
      setServiceMissing(true);
      document.getElementById('hero-service')?.focus();
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'callback',
          customerName: name.trim(),
          customerPhone: phone.trim(),
          service,
          hp_check: trap || undefined,
        }),
      });
      if (!response.ok) {
        throw new Error(`Callback request failed (${response.status})`);
      }
      reportLeadConversion('callback', service === UNKNOWN_SERVICE ? undefined : service);
      setStatus('success');
    } catch (error) {
      console.error('Error sending callback request:', error);
      setStatus('error');
    }
  }

  return (
    <div className="text-left text-neutral-900">
      {/* No overflow-hidden: the service list must be able to open past the card's edge */}
      <div className="rounded-3xl bg-white shadow-large">
        {status === 'success' ? (
          <div role="status" className="p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-green-600" aria-hidden="true" />
            <p className="card-title mt-3">Merci {name.trim().split(/\s+/)[0]} !</p>
            <p className="mx-auto mt-1 max-w-md text-sm leading-relaxed text-neutral-600">
              Nous vous rappelons au <strong className="text-neutral-900">{phone}</strong>{' '}
              pendant nos horaires d&apos;ouverture ({openingHoursSummary()}).
            </p>
            <Link
              href="/rendez-vous"
              className={buttonClass({ variant: 'outline', size: 'sm', className: 'mt-4' })}
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Choisir un créneau en ligne
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} aria-labelledby="hero-form-title" className="relative">
            {/* Yellow header, like the "Comment ça marche" cards */}
            <div className="rounded-t-3xl bg-accent px-5 py-4 sm:px-6">
              <p
                id="hero-form-title"
                className="font-display text-2xl font-extrabold uppercase leading-[1.05] text-neutral-950 sm:text-[1.75rem]"
              >
                Pare-brise impacté, fissuré ou cassé ?
              </p>
              <p className="mt-1.5 text-sm leading-snug text-neutral-900/80">
                Laissez votre nom et votre numéro : nous vous rappelons gratuitement.
              </p>
            </div>

            {/*
              Honeypot field — hidden from users, bots tend to fill it. Its name must not look like
              anything browsers or password managers autofill (it used to be "company", which Chrome
              filled, so real requests were silently dropped as spam).
            */}
            <div className="absolute left-[-9999px] top-[-9999px]" aria-hidden="true">
              <label htmlFor="hero-hp-check">Ne pas remplir</label>
              <input
                id="hero-hp-check"
                name="hp_check"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                data-lpignore="true"
                data-1p-ignore="true"
                data-form-type="other"
                value={trap}
                onChange={(e) => setTrap(e.target.value)}
              />
            </div>

            <div className="p-5 sm:p-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="hero-name"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-neutral-700"
                  >
                    Nom
                  </label>
                  <div className="relative">
                    <User
                      className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400"
                      aria-hidden="true"
                    />
                    <Input
                      id="hero-name"
                      name="name"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom"
                      className="!pl-11"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="hero-phone"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-neutral-700"
                  >
                    Téléphone
                  </label>
                  <div className="relative">
                    <Phone
                      className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400"
                      aria-hidden="true"
                    />
                    <Input
                      id="hero-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      pattern="[0-9 +().-]{10,20}"
                      title="Numéro de téléphone (10 chiffres minimum)"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Votre téléphone"
                      className="!pl-11"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                <div>
                  <label
                    id="hero-service-label"
                    htmlFor="hero-service"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-neutral-700"
                  >
                    Service
                  </label>
                  <ServicePicker
                    id="hero-service"
                    labelId="hero-service-label"
                    value={service}
                    onChange={(value) => {
                      setService(value);
                      setServiceMissing(false);
                    }}
                    options={serviceOptions}
                    invalid={serviceMissing}
                  />
                </div>
                <Button type="submit" className="w-full sm:w-auto" disabled={status === 'loading'}>
                  {status === 'loading' ? 'Envoi…' : 'Être rappelé'}
                  {status !== 'loading' && <ArrowRight className="h-5 w-5" aria-hidden="true" />}
                </Button>
              </div>
              {serviceMissing && (
                <p role="alert" className="mt-2 text-sm font-semibold text-primary">
                  Choisissez un service (ou « Autre / je ne sais pas »).
                </p>
              )}

              {/* Replaces the former white phone strip: the number stays visible, tracked like every call button */}
              <p className="mt-4 flex items-center justify-center gap-2 text-sm text-neutral-600 sm:justify-start">
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                Ou appelez-nous :
                <CallLink className="font-bold text-neutral-900 underline-offset-4 hover:text-primary hover:underline">
                  {nationalPhone}
                </CallLink>
              </p>

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-3 flex items-start gap-3 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <p className="text-neutral-700">
                    L&apos;envoi a échoué. Réessayez ou appelez-nous au{' '}
                    <CallLink className="font-semibold text-primary">{siteConfig.phone}</CallLink>.
                  </p>
                </div>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
