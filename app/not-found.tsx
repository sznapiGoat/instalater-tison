import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PhoneCTA } from "@/components/site/PhoneCTA";
import { buttonVariants } from "@/components/ui/button";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: `Stránka nenalezena | ${site.name}` },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      <div className="shell relative flex min-h-[78vh] flex-col justify-center pb-20 pt-[136px]">
        <p
          className="font-display font-extrabold leading-[0.85] text-white/10"
          style={{ fontSize: "clamp(6rem, 20vw, 15rem)" }}
        >
          404
        </p>
        <h1 className="display-lg mt-4 max-w-2xl text-white">
          Tahle trasa nikam nevede
        </h1>
        <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-white/70">
          Stránku, kterou hledáte, jsme nenašli. Zkuste některou ze služeb níž,
          nebo rovnou zavolejte.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <PhoneCTA />
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "ghostLight", size: "lg" }), "group px-6")}
          >
            Na úvodní stranu
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <ul className="mt-12 flex flex-wrap gap-2 border-t border-white/15 pt-8">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/${s.slug}`}
                className="flex items-center gap-2 border border-white/20 px-3.5 py-2 text-[0.9rem] text-white/80 transition-colors hover:border-white/60 hover:text-white"
              >
                <span aria-hidden className="h-4 w-1" style={{ background: s.accent }} />
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="stripe h-[5px] w-full" aria-hidden />
    </section>
  );
}
