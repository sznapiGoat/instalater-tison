import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { AnimatedIcon } from "@/components/site/AnimatedIcon";
import type { Service } from "@/lib/services";

/**
 * Buňka v mřížce služeb. Barva oboru jen v proužku a ikoně, zbytek neutrální.
 * Hover: proužek zesílí a šipka se posune, nic neposkakuje.
 */
export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="group relative bg-paper transition-colors duration-150 ease-out hover:bg-[#FBFCFD]">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[3px] origin-top transition-transform duration-150 ease-out group-hover:scale-y-[2]"
        style={{ background: service.accent }}
      />
      <div className="p-6 sm:p-7">
        <span style={{ color: service.accent }}>
          <AnimatedIcon icon={service.icon} />
        </span>

        <h3 className="mt-5 font-display text-[1.4rem] font-bold tracking-[-0.02em]">
          <Link href={`/${service.slug}`} className="after:absolute after:inset-0">
            {service.name}
          </Link>
        </h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-steel">{service.teaser}</p>

        <ul className="mt-5 space-y-1.5 border-t border-line pt-4">
          {service.items.map((it) => (
            <li key={it.name} className="flex items-baseline gap-2.5 text-[0.875rem] text-graphite">
              <span aria-hidden className="h-px w-2 shrink-0 translate-y-[-4px] bg-steel" />
              {it.name}
            </li>
          ))}
        </ul>

        <span className="mt-6 inline-flex items-center gap-1.5 font-display text-[0.9rem] font-semibold text-navy underline decoration-transparent decoration-2 underline-offset-4 transition-colors duration-150 group-hover:decoration-signal">
          Detail služby
          <ArrowUpRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </div>
  );
}
