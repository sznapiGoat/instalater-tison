import { Phone } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Hlavní CTA webu: číslo, na které se dá rovnou klepnout. */
export function PhoneCTA({ className }: { className?: string }) {
  return (
    <a href={site.phoneHref} className={cn(buttonVariants({ size: "lg" }), "gap-2.5", className)}>
      <Phone className="h-[1.05rem] w-[1.05rem]" strokeWidth={2.4} />
      {site.phoneDisplay}
    </a>
  );
}
