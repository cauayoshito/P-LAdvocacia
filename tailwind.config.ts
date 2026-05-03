import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Backgrounds (preto profundo, grafite, surfaces)
        ink: {
          950: "#080809", // bg principal
          900: "#0C0C0E", // bg-2
          800: "#111114", // surface
          700: "#16161A", // surface-2
          600: "#1C1C22", // surface-3
        },
        // Dourado metálico envelhecido
        gold: {
          100: "#F4E9C4",
          200: "#E8D396",
          300: "#D6B96A",
          400: "#C9A85C", // principal
          500: "#B8924A",
          600: "#9C7A3A",
          700: "#7A5E2C",
        },
        // Off-white / marfim
        ivory: {
          50: "#FBF8F1",
          100: "#F5EFE0",
          200: "#EAE0C9",
        },
        // Linhas douradas
        line: {
          DEFAULT: "rgba(201, 168, 92, 0.18)",
          strong: "rgba(201, 168, 92, 0.35)",
        },
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Cormorant Garamond", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      letterSpacing: {
        ultra: "0.28em",
      },
      maxWidth: {
        page: "1340px",
      },
      animation: {
        shimmer: "shimmer 6s ease-in-out infinite",
        "fade-in-up": "fadeInUp 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        ping: "ping 2.4s cubic-bezier(0,0,0.2,1) infinite",
      },
      keyframes: {
        shimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        ping: {
          "75%, 100%": { transform: "scale(1.4)", opacity: "0" },
        },
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #9C7A3A 0%, #C9A85C 50%, #9C7A3A 100%)",
        "gold-shine":
          "linear-gradient(135deg, #9C7A3A 0%, #C9A85C 25%, #F4E9C4 50%, #C9A85C 75%, #9C7A3A 100%)",
        "ink-radial":
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,168,92,0.08), transparent 70%)",
      },
    },
  },
  plugins: [],
};

export default config;
