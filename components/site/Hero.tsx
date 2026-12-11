"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { PhoneCTA } from "@/components/site/PhoneCTA";
import { EASE } from "@/components/site/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  const reduced = useReducedMotion();

  // Nástup nadpis → podtitul → CTA, krok 80 ms. Reduced motion = hned konečný stav.
  const enter = (i: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0.01 : 0.6, delay: reduced ? 0 : i * 0.08, ease: EASE },
  });

  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      <div className="shell relative grid gap-10 pb-0 pt-[112px] md:grid-cols-12 md:items-end md:gap-8 md:pb-0 md:pt-[152px]">
        <div className="md:col-span-6 md:pb-20">
          <motion.h1 className="display-xl text-white" {...enter(0)}>
            <span className="block">Instalatér a topenář</span>
            <span className="block">v Hrušovanech nad Jevišovkou</span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg"
            {...enter(1)}
          >
            Voda, topení, plyn, kanalizace, inspekce potrubí kamerou a strojní
            čištění odpadů. Přijedeme, vyslechneme
            si, co potřebujete, a nezávaznou cenovou nabídku uděláme na místě.
          </motion.p>

          <motion.div className="mt-8 flex flex-wrap items-center gap-3" {...enter(2)}>
            <PhoneCTA />
            <Link
              href="/#sluzby"
              className={cn(buttonVariants({ variant: "ghostLight", size: "lg" }), "group px-6")}
            >
              Co všechno děláme
              <ArrowRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <div className="relative -mx-5 h-[62vw] max-h-[560px] min-h-[260px] overflow-hidden sm:-mx-8 md:mx-0 md:h-[600px] lg:h-[640px] md:w-[calc(100%_+_max(0px,(100vw_-_76rem)/2)_+_2rem)]">
            <Image
              src="/img/van.jpg"
              alt="Bílá dodávka Miroslava Tisoně s polepem VODA, TOPENÍ, PLYN, nápisem čištění kanalizací - inspekce kamerou a telefonem 723 304 631, zaparkovaná u sportovního hřiště v Hrušovanech nad Jevišovkou"
              fill
              priority
              sizes="(max-width: 767px) 100vw, 52vw"
              className="object-cover object-[60%_center]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-transparent md:bg-gradient-to-r md:from-navy-deep/95 md:via-navy-deep/10 md:to-transparent"
              aria-hidden
            />
          </div>
        </div>
      </div>

      <div className="stripe h-[5px] w-full" aria-hidden />
    </section>
  );
}
