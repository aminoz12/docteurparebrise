import { Wallet, Truck, Shield, Award } from '@/components/ui/app-icons';

const items = [
  {
    icon: Wallet,
    title: 'Sans avance de frais',
    description: 'Nous sommes réglés directement par votre assurance*.',
  },
  {
    icon: Truck,
    title: 'Service mobile 7j/7',
    description: 'Intervention à domicile ou sur votre lieu de travail, sans supplément.',
  },
  {
    icon: Shield,
    title: 'Vitrage homologué 43R',
    description: 'Verre européen conforme aux normes constructeur, calibrage ADAS inclus.',
  },
  {
    icon: Award,
    title: 'Garantie 2 ans',
    description: "Pièces et main-d'œuvre, en atelier comme à domicile.",
  },
];

/**
 * "Pourquoi nous choisir ?" as a black band, like the footer: title on the
 * left, then a 2 × 2 grid on every screen (desktop: yellow icon square + text
 * side by side; phones: icon above the text), never a swipe row.
 */
export function WhyChooseUs() {
  return (
    <section className="section-y bg-neutral-950 text-white">
      <div className="container-page">
        <div className="mb-8 max-w-2xl md:mb-12">
          <p className="eyebrow mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            Nos engagements
          </p>
          <h2 className="section-title text-balance text-white">
            Pourquoi <span className="text-accent">nous</span> choisir ?
          </h2>
          <span aria-hidden="true" className="mt-4 block h-1 w-12 rounded-full bg-accent" />
        </div>

        {/* 2 × 2 on every screen; on phones the icon sits above the text so the narrow cells stay readable */}
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.title}
                className="flex flex-col gap-3 bg-neutral-950 p-4 sm:p-6 md:flex-row md:items-start md:gap-5 md:p-8"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-neutral-900 md:h-14 md:w-14">
                  <Icon className="h-6 w-6 md:h-7 md:w-7" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug text-white md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/70 sm:text-sm md:mt-1.5 md:text-base">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-xs text-white/50">
          * Dans le cadre de votre garantie bris de glace, selon les conditions de votre contrat.
        </p>
      </div>
    </section>
  );
}
