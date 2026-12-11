import type { Config } from "tailwindcss";

const config: Config = {
  // Na dotyku nezůstává hover "přilepený" po klepnutí.
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0E141B",
        graphite: "#33414E",
        steel: "#5C6B79",
        line: "#DFE4EA",
        mist: "#F1F4F7",
        paper: "#FFFFFF",
        navy: {
          DEFAULT: "#103A66",
          deep: "#0A2340",
          soft: "#1B5490",
        },
        signal: {
          DEFAULT: "#D2172E",
          deep: "#B81126",
        },
        azure: "#2E9BD6",
      },
      fontFamily: {
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        shell: "76rem",
      },
      boxShadow: {
        lift: "0 2px 4px rgba(14,20,27,.06), 0 28px 60px -28px rgba(14,20,27,.45)",
      },
    },
  },
  plugins: [],
};
export default config;
