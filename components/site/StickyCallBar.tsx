"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { site } from "@/lib/site";

/** Volací lišta na mobilu. Objeví se, jakmile uživatel odscrolluje hero. */
export function StickyCallBar() {
  const [show, setShow] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          aria-label="Rychlý kontakt"
          initial={reduced ? { opacity: 0 } : { y: "100%" }}
          animate={reduced ? { opacity: 1 } : { y: 0 }}
          exit={reduced ? { opacity: 0 } : { y: "100%", transition: { duration: 0.2, ease: [0.4, 0, 1, 1] } }}
          transition={{ duration: reduced ? 0.15 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 lg:hidden"
        >
          <div className="stripe h-[3px] w-full" aria-hidden />
          <div className="flex bg-ink pb-[env(safe-area-inset-bottom)]">
            <a
              href={site.phoneHref}
              className="flex h-14 flex-1 select-none items-center justify-center gap-2.5 bg-signal font-display font-semibold text-white transition-colors duration-150 active:bg-signal-deep"
            >
              <Phone className="h-[1.05rem] w-[1.05rem]" strokeWidth={2.4} />
              {site.phoneDisplay}
            </a>
            <a
              href={site.inquiryHref}
              className="flex h-14 w-[4.5rem] select-none items-center justify-center text-white transition-colors duration-150 active:bg-white/10"
              aria-label={`Napsat poptávku e-mailem na ${site.email}`}
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
