import { Bot, Gauge, Layers, Search, Server, ShieldCheck, Sparkles } from "@/components/Icons";
import type { Service } from "@/lib/services";

const map = { layers: Layers, server: Server, gauge: Gauge, search: Search, bot: Bot, shield: ShieldCheck, sparkles: Sparkles };

export default function ServiceIcon({ name, className = "h-5 w-5" }: { name: Service["icon"]; className?: string }) {
  const I = map[name];
  return <I className={className} />;
}
