import { cn } from "@/lib/utils";

/**
 * Logo z polepu dodávky překreslené do vektoru: ovál z červeného (topení)
 * a modrého (voda) oblouku, uprostřed žluté TISOŇ s tmavou konturou.
 * Původní logo.jpg má 430 px a bílé pozadí, na webu by bylo rozmazané.
 */

const RED = "#D2172E";
const BLUE = "#2E9BD6";
const YELLOW = "#F7D31E";
const INK = "#0E141B";

/** Půlměsíce: vnější elipsa 56 × 32, vnitřní o 10 px užší, ať jsou na bocích tlusté a nahoře do ztracena. */
function Arcs({ cx, cy, rx, ry, w }: { cx: number; cy: number; rx: number; ry: number; w: number }) {
  const top = `${cx} ${cy - ry}`;
  const bottom = `${cx} ${cy + ry}`;
  return (
    <>
      <path
        d={`M${top} A${rx} ${ry} 0 0 0 ${bottom} A${rx - w} ${ry} 0 0 1 ${top}Z`}
        fill={`url(#logo-red)`}
      />
      <path
        d={`M${top} A${rx} ${ry} 0 0 1 ${bottom} A${rx - w} ${ry} 0 0 0 ${top}Z`}
        fill={`url(#logo-blue)`}
      />
    </>
  );
}

function Gradients() {
  return (
    <defs>
      <linearGradient id="logo-red" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor={RED} />
        <stop offset="1" stopColor="#E9566A" />
      </linearGradient>
      <linearGradient id="logo-blue" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#1E7FC2" />
        <stop offset="1" stopColor={BLUE} />
      </linearGradient>
    </defs>
  );
}

function Name({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontFamily="var(--font-sans), system-ui, sans-serif"
      fontWeight={900}
      fontSize={size}
      letterSpacing={0.5}
      fill={YELLOW}
      stroke={INK}
      strokeWidth={size * 0.1}
      strokeLinejoin="round"
      paintOrder="stroke"
      // Kurzíva z polepu; písmo máme jen v normálním řezu, proto zkosení.
      transform={`skewX(-10) translate(${(y * Math.tan((10 * Math.PI) / 180)).toFixed(2)} 0)`}
      style={{ fontVariationSettings: '"wdth" 112' }}
    >
      TISOŇ
    </text>
  );
}

/** Znak do hlavičky: ovál se jménem. Čte se i ve 40 px výšky. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 72" className={cn("h-11 w-auto", className)} aria-hidden="true" focusable="false">
      <Gradients />
      <Arcs cx={60} cy={36} rx={58} ry={34} w={11} />
      <Name x={60} y={44.5} size={23} />
    </svg>
  );
}

/** Celé logo jako na dodávce, s obory v oblouku. Do patičky a tam, kde je místo. */
export function LogoFull({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const text = tone === "dark" ? "#FFFFFF" : INK;
  return (
    <svg viewBox="0 0 240 150" className={cn("h-auto w-56", className)} aria-hidden="true" focusable="false">
      <Gradients />
      <defs>
        <path id="logo-arch" d="M6 96 A114 82 0 0 1 234 96" />
      </defs>
      <text
        fontFamily="var(--font-sans), system-ui, sans-serif"
        fontWeight={600}
        fontSize={12}
        fill={text}
        letterSpacing={0.2}
      >
        <textPath href="#logo-arch" startOffset="50%" textAnchor="middle">
          topení • plyn • voda • čištění kanalizací
        </textPath>
      </text>
      <Arcs cx={120} cy={92} rx={92} ry={52} w={15} />
      <text
        x={120}
        y={74}
        textAnchor="middle"
        fontFamily="var(--font-sans), system-ui, sans-serif"
        fontWeight={600}
        fontSize={17}
        fill={text}
      >
        instalatér
      </text>
      <Name x={120} y={107} size={32} />
      <text
        x={120}
        y={129}
        textAnchor="middle"
        fontFamily="var(--font-sans), system-ui, sans-serif"
        fontWeight={600}
        fontSize={17}
        fill={text}
      >
        topenář
      </text>
    </svg>
  );
}
