import Image from "next/image";

import { Reveal } from "@/components/site/Reveal";
import type { Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";

/**
 * Zdrojové fotky mají kolem 400 px na šířku, proto držíme dlaždici do zhruba
 * 390 px. Všechny mají stejný poměr 4:3, výřez řídí object-position u fotky.
 *
 * `feature`: první fotka na desktopu přes dva sloupce a dva řádky. Jen pro
 * fotku, jejíž originál v photo-src má aspoň 800 px na šířku. Rozměry w/h
 * v lib/photos.ts jsou po zvětšení a o skutečné ostrosti nic neříkají.
 */
export function PhotoGrid({
  items,
  accent,
  feature = false,
  className,
}: {
  items: (Photo & { accent?: string })[];
  accent: string;
  feature?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-5 sm:grid-cols-2",
        items.length > 2 ? "lg:grid-cols-3" : "max-w-3xl",
        className
      )}
    >
      {items.map((p, i) => {
        const big = feature && i === 0;
        return (
          <Reveal
            key={p.src}
            delay={big ? 0 : (i % 3) * 0.08}
            className={cn(big && "sm:col-span-2 lg:row-span-2")}
          >
            <figure className="flex h-full flex-col">
              <div
                className={cn(
                  "relative aspect-[4/3] w-full overflow-hidden border border-line bg-mist",
                  big && "lg:aspect-auto lg:min-h-0 lg:flex-1"
                )}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={
                    big
                      ? "(max-width: 640px) 90vw, (max-width: 1024px) 90vw, 800px"
                      : "(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 390px"
                  }
                  className="object-cover"
                  style={{ objectPosition: p.pos ?? "center" }}
                />
              </div>
              <figcaption className="mt-2.5 flex gap-2.5 text-sm leading-snug text-steel">
                <span
                  aria-hidden
                  className="mt-[0.55rem] h-[2px] w-5 shrink-0"
                  style={{ background: p.accent ?? accent }}
                />
                <span>{p.caption}</span>
              </figcaption>
            </figure>
          </Reveal>
        );
      })}
    </div>
  );
}
