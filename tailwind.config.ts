import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mauve: {
          50: "#f7f2f8",
          100: "#eee0f0",
          200: "#dcc0e2",
          300: "#c199cf",
          400: "#a56cb8",
          500: "#87479f",
          600: "#6d3382",
          700: "#5a2969",
          // Couleur principale de l'identité CCLV (issue du logo)
          800: "#4a1f57",
          900: "#3c1848",
          950: "#260e30",
        },
        gold: {
          50: "#fdf9ec",
          100: "#f9edc4",
          200: "#f3db89",
          300: "#edc453",
          400: "#e7ac2e",
          // Couleur d'accent principale (or du blason)
          500: "#d19620",
          600: "#b3751a",
          700: "#8f5719",
          800: "#76451b",
          900: "#65391b",
        },
        ink: {
          // Gris foncé texte
          DEFAULT: "#2b2530",
          light: "#5c5563",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "mauve-gradient": "linear-gradient(135deg, #3c1848 0%, #4a1f57 45%, #6d3382 100%)",
        "gold-shine": "linear-gradient(135deg, #f3db89 0%, #d19620 50%, #f3db89 100%)",
      },
      boxShadow: {
        gold: "0 4px 24px -4px rgba(209,150,32,0.35)",
        mauve: "0 8px 32px -8px rgba(60,24,72,0.45)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
export default config;
