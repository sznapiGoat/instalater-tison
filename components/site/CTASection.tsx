import { Mail, MapPin, Phone } from "lucide-react";

import { PhoneCTA } from "@/components/site/PhoneCTA";
import { Reveal } from "@/components/site/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function CTASection({
  title = "Zavolejte, přijedeme se podívat",
  body = "Popište do telefonu, co se děje, a domluvíme termín. Nezávaznou cenovou nabídku dostanete rovnou na místě.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      <div className="shell relative py-20 sm:py-24">
        <Reveal className="max-w-2xl">
          <h2 className="display-lg text-white">{title}</h2>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-white/70 sm:text-lg">{body}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-9 flex flex-wrap items-center gap-3">
          <PhoneCTA />
          <a
            href={site.inquiryHref}
            className={cn(buttonVariants({ variant: "ghostLight", size: "lg" }), "px-6")}
          >
            <Mail className="h-4 w-4" />
            Napsat poptávku
          </a>
        </Reveal>

        <Reveal delay={0.16}>
          <ul className="mt-12 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-azure" />
              <a href={site.phoneHref} className="text-white/80 transition-colors duration-150 hover:text-white">
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-azure" />
              <a href={site.emailHref} className="break-all text-white/80 transition-colors duration-150 hover:text-white">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-azure" />
              <span className="text-white/80">
                {site.city} a široké okolí
              </span>
            </li>
          </ul>
        </Reveal>
      </div>
      <div className="stripe h-[5px] w-full" aria-hidden />
    </section>
  );
}
