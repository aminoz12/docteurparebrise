'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  FileText,
  CheckCircle2,
  AlertCircle,
  Home,
  Warehouse,
} from '@/components/ui/app-icons';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { CallLink } from '@/components/analytics/call-link';
import { bookingServices, isOpenOn, parseLocalDate, slotsFor, todayISO } from '@/lib/booking';
import { siteConfig, formatOpening, whatsappUrl } from '@/lib/siteConfig';
import { buttonClass } from '@/lib/button-styles';
import { reportLeadConversion } from '@/lib/gtag';
import { cn } from '@/lib/utils';

type LocationChoice = 'atelier' | 'domicile';
type Status = 'idle' | 'loading' | 'success' | 'error';

const labelClass = 'flex items-center gap-2 text-sm font-bold text-neutral-900';
const iconClass = 'h-4 w-4 text-primary';

const locationOptions: { value: LocationChoice; label: string; icon: typeof Home }[] = [
  { value: 'atelier', label: "À l'atelier", icon: Warehouse },
  { value: 'domicile', label: 'À domicile', icon: Home },
];

const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

export function RendezvousForm() {
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [dateError, setDateError] = useState<string | null>(null);
  const [time, setTime] = useState('');
  const [location, setLocation] = useState<LocationChoice>('atelier');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [trap, setTrap] = useState(''); // honeypot — must stay empty
  const [status, setStatus] = useState<Status>('idle');

  // Pre-select the service when arriving from a service page (/rendez-vous?service=…).
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('service');
    if (requested && (bookingServices as readonly string[]).includes(requested)) {
      setService(requested);
    }
  }, []);

  const today = useMemo(() => todayISO(), []);
  const slots = useMemo(() => (date && !dateError ? slotsFor(date) : []), [date, dateError]);

  const handleDateChange = (value: string) => {
    setDate(value);
    setTime('');
    if (!value) {
      setDateError(null);
      return;
    }
    if (!isOpenOn(value)) {
      setDateError('Nous sommes fermés le dimanche. Merci de choisir un autre jour.');
      return;
    }
    if (slotsFor(value).length === 0) {
      setDateError('Plus de créneau disponible ce jour-là. Merci de choisir une autre date.');
      return;
    }
    setDateError(null);
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!service || !date || !time || dateError || !customerName.trim() || !customerPhone.trim()) {
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service,
          date,
          time,
          location,
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          notes: notes.trim() || undefined,
          hp_check: trap || undefined,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Failed to save appointment (${response.status})`);
      }

      reportLeadConversion('booking', service);
      setStatus('success');
    } catch (error) {
      console.error('Error saving appointment:', error);
      setStatus('error');
    }
  }

  if (status === 'success') {
    const parsed = parseLocalDate(date);
    return (
      <div
        role="status"
        className="mx-auto max-w-2xl rounded-3xl border border-neutral-200 bg-white p-8 text-center shadow-card md:p-12"
      >
        <CheckCircle2 className="mx-auto h-14 w-14 text-green-600" aria-hidden="true" />
        <h2 className="card-title mt-5 text-2xl">Demande enregistrée !</h2>
        <p className="mt-3 leading-relaxed text-neutral-600">
          Un de nos conseillers vous appelle au <strong>{customerPhone}</strong> dans les plus
          brefs délais pour confirmer votre rendez-vous{' '}
          {parsed && (
            <>
              du <strong>{dateFormatter.format(parsed)}</strong> à <strong>{time}</strong>
            </>
          )}
          .
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonClass()}>
            Retour à l&apos;accueil
          </Link>
          <CallLink className={buttonClass({ variant: 'outline' })}>
            <Phone className="h-4 w-4" aria-hidden="true" />
            {siteConfig.phone}
          </CallLink>
        </div>
      </div>
    );
  }

  const weekday = siteConfig.openingHours.find((entry) => entry.dow === 1);
  const saturday = siteConfig.openingHours.find((entry) => entry.dow === 6);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card sm:p-8 md:p-10"
      >
        <h2 className="card-title text-2xl">Planifier votre rendez-vous</h2>
        <p className="mt-1 text-sm text-neutral-500">
          Les champs marqués d&apos;un * sont obligatoires.
        </p>

        {/* Honeypot field — hidden from users, bots tend to fill it. Name chosen so browsers don't autofill it. */}
        <div className="absolute left-[-9999px] top-[-9999px]" aria-hidden="true">
          <label htmlFor="booking-hp-check">Ne pas remplir</label>
          <input
            id="booking-hp-check"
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

        <div className="mt-8 space-y-6">
          {/* Service */}
          <div className="space-y-2">
            <label htmlFor="service" className={labelClass}>
              <FileText className={iconClass} aria-hidden="true" />
              Service souhaité *
            </label>
            <Select
              id="service"
              required
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="" disabled>
                Sélectionner un service
              </option>
              {bookingServices.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>
          </div>

          {/* Location */}
          <fieldset className="space-y-2">
            <legend className={labelClass}>
              <MapPin className={iconClass} aria-hidden="true" />
              Lieu d&apos;intervention *
            </legend>
            <div className="grid grid-cols-2 gap-3">
              {locationOptions.map((option) => {
                const active = location === option.value;
                const Icon = option.icon;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLocation(option.value)}
                    className={cn(
                      'flex h-12 items-center justify-center gap-2 rounded-xl border-2 text-sm font-bold transition',
                      active
                        ? 'border-primary bg-primary text-white shadow-md'
                        : 'border-neutral-200 bg-white text-neutral-800 hover:border-primary/60',
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Date & time */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="date" className={labelClass}>
                <Calendar className={iconClass} aria-hidden="true" />
                Date souhaitée *
              </label>
              <Input
                id="date"
                type="date"
                required
                min={today}
                value={date}
                onChange={(e) => handleDateChange(e.target.value)}
                aria-invalid={dateError ? true : undefined}
                aria-describedby={dateError ? 'date-error' : 'date-help'}
              />
              {dateError ? (
                <p id="date-error" className="flex items-start gap-1.5 text-sm text-primary">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  {dateError}
                </p>
              ) : (
                <p id="date-help" className="text-xs text-neutral-500">
                  Ouvert du lundi au vendredi {weekday && formatOpening(weekday)}, le samedi{' '}
                  {saturday && formatOpening(saturday)}.
                </p>
              )}
            </div>
            <div className="space-y-2">
              <label htmlFor="time" className={labelClass}>
                <Clock className={iconClass} aria-hidden="true" />
                Créneau horaire *
              </label>
              <Select
                id="time"
                required
                value={time}
                disabled={!date || Boolean(dateError) || slots.length === 0}
                onChange={(e) => setTime(e.target.value)}
              >
                <option value="" disabled>
                  {date && !dateError ? 'Sélectionner un horaire' : "Choisissez d'abord une date"}
                </option>
                {slots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          {/* Customer */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="name" className={labelClass}>
                <User className={iconClass} aria-hidden="true" />
                Nom et prénom *
              </label>
              <Input
                id="name"
                required
                autoComplete="name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ex : Martin Dupont"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="phone" className={labelClass}>
                <Phone className={iconClass} aria-hidden="true" />
                Téléphone *
              </label>
              <Input
                id="phone"
                type="tel"
                required
                autoComplete="tel"
                inputMode="tel"
                pattern="[0-9 +().-]{10,20}"
                title="Numéro de téléphone (10 chiffres minimum)"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Ex : 06 12 34 56 78"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <label htmlFor="notes" className={labelClass}>
              <FileText className={iconClass} aria-hidden="true" />
              Informations complémentaires
            </label>
            <Textarea
              id="notes"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex : Modèle du véhicule, présence de capteurs ADAS, particularités d'accès…"
            />
          </div>

          <Button type="submit" size="lg" fullWidth disabled={status === 'loading'}>
            {status === 'loading' ? 'Enregistrement…' : 'Confirmer ma demande'}
          </Button>

          {status === 'error' && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-primary/30 bg-primary/5 px-5 py-4"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-bold text-neutral-900">Erreur lors de l&apos;enregistrement</p>
                <p className="mt-1 text-neutral-700">
                  Veuillez réessayer ou nous appeler directement au{' '}
                  <CallLink className="font-semibold text-primary">{siteConfig.phone}</CallLink>.
                </p>
              </div>
            </div>
          )}
        </div>
      </form>

      <aside className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 md:p-8">
        <h2 className="card-title">Comment ça fonctionne ?</h2>
        <ol className="mt-5 space-y-4">
          {[
            "Renseignez votre service, la date, le créneau et le lieu d'intervention.",
            'Nous préparons votre intervention et vérifions la disponibilité du vitrage.',
            'Un conseiller vous appelle pour confirmer les détails du rendez-vous.',
          ].map((step, idx) => (
            <li key={step} className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {idx + 1}
              </span>
              <p className="pt-1 text-sm leading-relaxed text-neutral-700">{step}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-4">
          <p className="text-sm font-bold text-neutral-900">Horaires d&apos;ouverture</p>
          <dl className="mt-2 space-y-1 text-sm">
            {siteConfig.openingHours.map((entry) => (
              <div key={entry.day} className="flex justify-between gap-4">
                <dt className="text-neutral-600">{entry.day}</dt>
                <dd className={entry.open ? 'font-semibold text-neutral-900' : 'text-neutral-400'}>
                  {formatOpening(entry)}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-neutral-600">
          Une urgence ? Appelez-nous au{' '}
          <CallLink className="font-bold text-primary">{siteConfig.phone}</CallLink> ou
          écrivez-nous sur{' '}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-primary"
          >
            WhatsApp
          </a>
          .
        </p>
      </aside>
    </div>
  );
}
