import type { ComponentProps, ComponentType } from 'react';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowRight';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowUpRight';
import { CalendarBlankIcon } from '@phosphor-icons/react/dist/ssr/CalendarBlank';
import { CaretDownIcon } from '@phosphor-icons/react/dist/ssr/CaretDown';
import { CaretRightIcon } from '@phosphor-icons/react/dist/ssr/CaretRight';
import { CheckIcon } from '@phosphor-icons/react/dist/ssr/Check';
import { QuestionIcon } from '@phosphor-icons/react/dist/ssr/Question';
import { CarIcon } from '@phosphor-icons/react/dist/ssr/Car';
import { CheckCircleIcon } from '@phosphor-icons/react/dist/ssr/CheckCircle';
import { ClockIcon } from '@phosphor-icons/react/dist/ssr/Clock';
import { DropIcon } from '@phosphor-icons/react/dist/ssr/Drop';
import { EnvelopeSimpleIcon } from '@phosphor-icons/react/dist/ssr/EnvelopeSimple';
import { FacebookLogoIcon } from '@phosphor-icons/react/dist/ssr/FacebookLogo';
import { FileTextIcon } from '@phosphor-icons/react/dist/ssr/FileText';
import { GiftIcon } from '@phosphor-icons/react/dist/ssr/Gift';
import { HouseIcon } from '@phosphor-icons/react/dist/ssr/House';
import { InstagramLogoIcon } from '@phosphor-icons/react/dist/ssr/InstagramLogo';
import { KeyIcon } from '@phosphor-icons/react/dist/ssr/Key';
import { LightbulbIcon } from '@phosphor-icons/react/dist/ssr/Lightbulb';
import { LightningIcon } from '@phosphor-icons/react/dist/ssr/Lightning';
import { LinkedinLogoIcon } from '@phosphor-icons/react/dist/ssr/LinkedinLogo';
import { ListIcon } from '@phosphor-icons/react/dist/ssr/List';
import { MapPinIcon } from '@phosphor-icons/react/dist/ssr/MapPin';
import { MedalIcon } from '@phosphor-icons/react/dist/ssr/Medal';
import { NavigationArrowIcon } from '@phosphor-icons/react/dist/ssr/NavigationArrow';
import { PackageIcon } from '@phosphor-icons/react/dist/ssr/Package';
import { PhoneIcon } from '@phosphor-icons/react/dist/ssr/Phone';
import { PlusIcon } from '@phosphor-icons/react/dist/ssr/Plus';
import { ShieldIcon } from '@phosphor-icons/react/dist/ssr/Shield';
import { ShieldCheckIcon } from '@phosphor-icons/react/dist/ssr/ShieldCheck';
import { SparkleIcon } from '@phosphor-icons/react/dist/ssr/Sparkle';
import { StarIcon } from '@phosphor-icons/react/dist/ssr/Star';
import { SunIcon } from '@phosphor-icons/react/dist/ssr/Sun';
import { TagIcon } from '@phosphor-icons/react/dist/ssr/Tag';
import { TargetIcon } from '@phosphor-icons/react/dist/ssr/Target';
import { TicketIcon } from '@phosphor-icons/react/dist/ssr/Ticket';
import { TiktokLogoIcon } from '@phosphor-icons/react/dist/ssr/TiktokLogo';
import { TruckIcon } from '@phosphor-icons/react/dist/ssr/Truck';
import { UserIcon } from '@phosphor-icons/react/dist/ssr/User';
import { UsersIcon } from '@phosphor-icons/react/dist/ssr/Users';
import { WalletIcon } from '@phosphor-icons/react/dist/ssr/Wallet';
import { WarehouseIcon } from '@phosphor-icons/react/dist/ssr/Warehouse';
import { WarningCircleIcon } from '@phosphor-icons/react/dist/ssr/WarningCircle';
import { WrenchIcon } from '@phosphor-icons/react/dist/ssr/Wrench';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';

/**
 * The site's icon set: Phosphor Icons, one file per icon (keeps the bundle
 * and dev compile small). Components keep the names the code already uses,
 * so the whole set can be swapped here in one place.
 *
 * Weights by role:
 * - duotone: pictograms (phone, shield, truck…) — two tones, more character
 * - bold: interface glyphs (arrows, plus, close, menu)
 * - fill: rating stars and social logos
 */
type PhosphorProps = ComponentProps<typeof PhoneIcon>;
type Weight = NonNullable<PhosphorProps['weight']>;

export type AppIcon = ComponentType<PhosphorProps>;

function icon(Base: AppIcon, weight: Weight, name: string): AppIcon {
  const Icon = (props: PhosphorProps) => <Base weight={weight} {...props} />;
  Icon.displayName = name;
  return Icon;
}

// Interface glyphs
export const ArrowRight = icon(ArrowRightIcon, 'bold', 'ArrowRight');
export const ArrowUpRight = icon(ArrowUpRightIcon, 'bold', 'ArrowUpRight');
export const ChevronRight = icon(CaretRightIcon, 'bold', 'ChevronRight');
export const ChevronDown = icon(CaretDownIcon, 'bold', 'ChevronDown');
export const Check = icon(CheckIcon, 'bold', 'Check');
export const Plus = icon(PlusIcon, 'bold', 'Plus');
export const X = icon(XIcon, 'bold', 'X');
export const Menu = icon(ListIcon, 'bold', 'Menu');

// Rating and brands
export const Star = icon(StarIcon, 'fill', 'Star');
export const Facebook = icon(FacebookLogoIcon, 'fill', 'Facebook');
export const Instagram = icon(InstagramLogoIcon, 'fill', 'Instagram');
export const Linkedin = icon(LinkedinLogoIcon, 'fill', 'Linkedin');
export const Music2 = icon(TiktokLogoIcon, 'fill', 'TikTok');

// Pictograms
export const AlertCircle = icon(WarningCircleIcon, 'duotone', 'AlertCircle');
export const Award = icon(MedalIcon, 'duotone', 'Award');
export const Calendar = icon(CalendarBlankIcon, 'duotone', 'Calendar');
export const Car = icon(CarIcon, 'duotone', 'Car');
export const CheckCircle = icon(CheckCircleIcon, 'duotone', 'CheckCircle');
export const CheckCircle2 = CheckCircle;
export const CircleDot = icon(TargetIcon, 'duotone', 'CircleDot');
export const Clock = icon(ClockIcon, 'duotone', 'Clock');
export const Clock3 = Clock;
export const Droplets = icon(DropIcon, 'duotone', 'Droplets');
export const FileText = icon(FileTextIcon, 'duotone', 'FileText');
export const Gift = icon(GiftIcon, 'duotone', 'Gift');
export const Home = icon(HouseIcon, 'duotone', 'Home');
export const HomeIcon = Home;
export const KeyRound = icon(KeyIcon, 'duotone', 'KeyRound');
export const Lightbulb = icon(LightbulbIcon, 'duotone', 'Lightbulb');
export const Mail = icon(EnvelopeSimpleIcon, 'duotone', 'Mail');
export const MapPin = icon(MapPinIcon, 'duotone', 'MapPin');
export const Navigation = icon(NavigationArrowIcon, 'duotone', 'Navigation');
export const PackageCheck = icon(PackageIcon, 'duotone', 'PackageCheck');
export const Phone = icon(PhoneIcon, 'duotone', 'Phone');
export const Shield = icon(ShieldIcon, 'duotone', 'Shield');
export const ShieldCheck = icon(ShieldCheckIcon, 'duotone', 'ShieldCheck');
export const Sparkles = icon(SparkleIcon, 'duotone', 'Sparkles');
export const SunMedium = icon(SunIcon, 'duotone', 'SunMedium');
export const Tag = icon(TagIcon, 'duotone', 'Tag');
export const Ticket = icon(TicketIcon, 'duotone', 'Ticket');
export const Truck = icon(TruckIcon, 'duotone', 'Truck');
export const User = icon(UserIcon, 'duotone', 'User');
export const Users = icon(UsersIcon, 'duotone', 'Users');
export const Wallet = icon(WalletIcon, 'duotone', 'Wallet');
export const Warehouse = icon(WarehouseIcon, 'duotone', 'Warehouse');
export const Wrench = icon(WrenchIcon, 'duotone', 'Wrench');
export const HelpCircle = icon(QuestionIcon, 'duotone', 'HelpCircle');
export const Zap = icon(LightningIcon, 'duotone', 'Zap');
