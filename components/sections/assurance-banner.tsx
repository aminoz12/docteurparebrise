import Image from 'next/image';
import { insurers } from '@/lib/insurers';
import { SectionHeader } from '@/components/ui/section-header';

export function AssuranceBanner() {
  // Duplicated once so the CSS marquee loops seamlessly.
  const logos = [...insurers, ...insurers];

  return (
    <section className="border-b border-neutral-100 bg-white py-10 md:py-12">
      <div className="container-page">
        <SectionHeader
          title={
            <>
              Rien à payer <span className="mark-accent">avec l&apos;assurance</span>
            </>
          }
          lead="Votre garantie bris de glace prend tout en charge : franchise offerte, zéro frais à avancer. Nous travaillons avec tous les assureurs."
        />
      </div>

      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul
          className="animate-marquee flex w-max items-center gap-12 pr-12 md:gap-16 md:pr-16"
          aria-label="Assureurs partenaires"
        >
          {logos.map((insurer, index) => {
            const duplicate = index >= insurers.length;
            return (
              <li
                key={`${insurer.file}-${index}`}
                aria-hidden={duplicate || undefined}
                className="flex h-12 w-32 shrink-0 items-center justify-center md:h-14 md:w-40"
              >
                <Image
                  src={`/assurances/${insurer.file}`}
                  alt={duplicate ? '' : insurer.name}
                  width={160}
                  height={56}
                  className="h-10 w-auto max-w-[8.5rem] object-contain md:h-12"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
