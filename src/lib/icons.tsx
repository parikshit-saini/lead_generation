import {
  Megaphone, CalendarCheck, Radar, RefreshCw, Database,
  Home, Building2, HeartPulse, Wrench, Sun, Briefcase,
  type LucideProps,
} from "lucide-react";

const map = { Megaphone, CalendarCheck, Radar, RefreshCw, Database, Home, Building2, HeartPulse, Wrench, Sun, Briefcase };
export type IconName = keyof typeof map;

/** Renders one of the content-configured icons by name. */
export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = map[name];
  return <Cmp aria-hidden="true" {...props} />;
}
