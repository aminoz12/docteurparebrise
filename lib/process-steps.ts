import { CheckCircle, Clock3, HomeIcon, ShieldCheck, type AppIcon } from '@/components/ui/app-icons';

export type ProcessStep = {
  icon: AppIcon;
  number: string;
  title: string;
  description: string;
};

/** "Comment ça marche": shared by the desktop grid and the phone scroll stack. */
export const processSteps: ProcessStep[] = [
  {
    icon: Clock3,
    number: '01',
    title: 'Choisissez votre créneau',
    description: "Remplissez le formulaire en ligne ou appelez-nous pour convenir d'un rendez-vous.",
  },
  {
    icon: HomeIcon,
    number: '02',
    title: 'Intervention',
    description: "Nous intervenons à l'atelier ou à votre domicile, avec le matériel adapté.",
  },
  {
    icon: ShieldCheck,
    number: '03',
    title: 'Contrôle qualité',
    description: "Vérification visuelle, tests d'étanchéité et recalibrage ADAS si nécessaire.",
  },
  {
    icon: CheckCircle,
    number: '04',
    title: 'Validation',
    description: "Vous n'avez rien à payer : votre assurance gère tout, nous nous occupons du reste.",
  },
];
