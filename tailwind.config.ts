import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        "background-muted": "var(--background-muted)",
        foreground: "var(--foreground)",
        // Channel-based so opacity modifiers (bg-primary/10) work.
        primary: {
          DEFAULT: "rgb(var(--primary-rgb) / <alpha-value>)",
          hover: "var(--primary-hover)",
          dark: "var(--primary-dark)",
          light: "var(--primary-light)",
        },
        "primary-foreground": "var(--primary-foreground)",
        accent: {
          DEFAULT: "rgb(var(--accent-rgb) / <alpha-value>)",
          dark: "var(--accent-dark)",
          light: "var(--accent-light)",
        },
        "accent-foreground": "var(--accent-foreground)",
        border: "var(--border)",
        neutral: {
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#e5e5e5",
          300: "#d4d4d4",
          400: "#a3a3a3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
          950: "#0a0a0a",
        },
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      boxShadow: {
        soft: "0 2px 15px rgba(0,0,0,0.06)",
        card: "0 10px 30px rgba(0,0,0,0.08)",
        large: "0 8px 35px rgba(0,0,0,0.16)",
        glow: "0 0 30px rgba(225, 6, 0, 0.25)",
      },
      fontFamily: {
        sans: ["var(--font-barlow)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["var(--font-barlow-condensed)", "var(--font-barlow)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-primary":
          "linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
