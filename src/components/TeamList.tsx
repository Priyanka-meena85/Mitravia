import Image from "next/image";
import { team } from "@/lib/site";

/** Roles always show; a name and photo appear once they are filled in for that member in site.ts. */
export default function TeamList() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {team.map((m) => (
        <li key={m.role} className="flex gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
          {m.image && (
            <Image src={m.image} alt={m.name ?? m.role} width={56} height={56} className="h-14 w-14 shrink-0 rounded-xl object-cover object-[50%_20%]" />
          )}
          <div>
            <p className="text-sm font-semibold text-white">{m.name ?? m.role}</p>
            {m.name && <p className="text-xs text-gold">{m.role}</p>}
            <p className="mt-1 text-xs leading-relaxed text-fog">{m.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
