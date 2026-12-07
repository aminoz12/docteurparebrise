import Link from 'next/link';
import { ArrowRight } from '@/components/ui/app-icons';
import { buttonClass } from '@/lib/button-styles';
import { processSteps } from '@/lib/process-steps';
import { SectionHeader } from '@/components/ui/section-header';
import { StepStack } from '@/components/sections/step-stack';

const title = 'Comment ça marche';
const lead = 'Une prise en charge simple et transparente, de la demande à la validation finale.';

function StartCta({ className }: { className?: string }) {
  return (
    <div className={className}>
      <p className="text-lg text-neutral-600">Prêt à commencer ?</p>
      <Link href="/rendez-vous" className={buttonClass({ size: 'lg', className: 'mt-4' })}>
        Prendre rendez-vous
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </Link>
    </div>
  );
}

export function Process() {
  return (
    <section className="bg-white">
      {/* Phones: the section pins and the steps slide in from the right as the visitor scrolls */}
      <StepStack
        className="md:hidden"
        header={<SectionHeader align="center" eyebrow="Processus" title={title} lead={lead} className="!mb-6" />}
        footer={<StartCta className="mt-6 text-center" />}
      />

      {/* Tablets and computers: the yellow cards in one joined grid */}
      <div className="section-y hidden md:block">
        <div className="container-page">
          <SectionHeader align="center" eyebrow="Processus" title={title} lead={lead} />

          <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-accent-dark/40 bg-accent-dark/40 lg:grid-cols-4">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="bg-accent p-6 md:p-8">
                  <span className="font-display text-4xl font-extrabold leading-none text-primary">
                    {step.number}
                  </span>
                  <Icon className="mt-5 h-6 w-6 text-neutral-900" aria-hidden="true" />
                  <h3 className="card-title mt-3">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-800">{step.description}</p>
                </li>
              );
            })}
          </ol>

          <StartCta className="mt-12 text-center" />
        </div>
      </div>
    </section>
  );
}
