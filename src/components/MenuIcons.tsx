import {
  Bot, Briefcase, Building2, Cloud, Code2, Cpu, CreditCard, Database, Factory, Glasses, Globe, GraduationCap, Handshake, LineChart, MapPin,
  MessageCircle, Plug, Rocket, Search, ShieldCheck, Sparkles, Stethoscope, UtensilsCrossed,
} from "@/components/Icons";
import type { SolutionIcon as SI } from "@/lib/solutions";
import type { IntegrationIcon as II } from "@/lib/integrations";
import type { ProjectIconName as PI } from "@/lib/projects";

const sol = { stethoscope: Stethoscope, handshake: Handshake, utensils: UtensilsCrossed, glasses: Glasses, building: Building2, factory: Factory, rocket: Rocket, search: Search };
const int = { message: MessageCircle, shield: ShieldCheck, card: CreditCard, database: Database, chart: LineChart, cloud: Cloud, pin: MapPin, cpu: Cpu, plug: Plug };
const proj = { stethoscope: Stethoscope, handshake: Handshake, factory: Factory, bot: Bot, utensils: UtensilsCrossed, glasses: Glasses, building: Building2, graduation: GraduationCap, sparkles: Sparkles, briefcase: Briefcase, globe: Globe, code: Code2 };

export const SolutionIcon = ({ name, className = "h-4 w-4" }: { name: SI; className?: string }) => {
  const I = sol[name];
  return <I className={className} />;
};
export const IntegrationIcon = ({ name, className = "h-4 w-4" }: { name: II; className?: string }) => {
  const I = int[name];
  return <I className={className} />;
};
export const ProjectIcon = ({ name, className = "h-4 w-4" }: { name: PI; className?: string }) => {
  const I = proj[name];
  return <I className={className} />;
};

/** Rounded gradient tile that wraps a menu icon. */
export const IconTile = ({ children, size = "h-9 w-9" }: { children: React.ReactNode; size?: string }) => (
  <span className={`mt-0.5 grid ${size} shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet/25 to-cyan/10 text-white ring-1 ring-white/10 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}>
    {children}
  </span>
);
