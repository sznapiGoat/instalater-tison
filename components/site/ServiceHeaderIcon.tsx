import { AnimatedIcon } from "@/components/site/AnimatedIcon";
import type { IconKey } from "@/lib/services";

/** Oborový znak v hlavičce podstránky. Jednou se nakreslí, pak stojí. */
export function ServiceHeaderIcon({ icon, accent }: { icon: IconKey; accent: string }) {
  return (
    <span
      className="relative inline-flex h-16 w-16 items-center justify-center border"
      style={{ color: accent, borderColor: `${accent}44`, background: `${accent}12` }}
    >
      <AnimatedIcon icon={icon} className="h-9 w-9" />
    </span>
  );
}
