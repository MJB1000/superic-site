import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  // The design system (src/design-system) brings its own base styles.
  corePlugins: { preflight: false },
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: "var(--font-sans)",
        mono: "var(--font-mono)",
        display: "var(--font-display)",
      },
      colors: {
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--focus)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--muted)",
          foreground: "var(--body-text)",
        },
        destructive: {
          DEFAULT: "var(--danger)",
          foreground: "var(--on-danger)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-text)",
        },
        accent: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        popover: {
          DEFAULT: "var(--card)",
          foreground: "var(--foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--foreground)",
        },
        // Design system tokens (src/design-system/tokens.css)
        "terminal-black": "var(--terminal-black)",
        "terminal-white": "var(--terminal-white)",
        "body-text": "var(--body-text)",
        "secondary-text": "var(--secondary-text)",
        "muted-text": "var(--muted-text)",
        "signal-green": {
          DEFAULT: "var(--signal-green)",
          light: "var(--signal-green-light)",
          deep: "var(--signal-green-deep)",
        },
        surface: {
          DEFAULT: "var(--card)",
          border: "var(--border)",
        },
        sidebar: {
          DEFAULT: "var(--card)",
          foreground: "var(--secondary-text)",
          primary: "var(--primary)",
          "primary-foreground": "var(--primary-foreground)",
          accent: "var(--muted)",
          "accent-foreground": "var(--foreground)",
          border: "var(--border)",
          ring: "var(--focus)",
        },
      },
      // Pixel style: square corners everywhere. Every rounded-* utility
      // (including shadcn's lg/md/sm) resolves to 0, so cards, tags, inputs,
      // buttons and status dots all read as 8-bit blocks.
      borderRadius: {
        none: "0px",
        sm: "0px",
        DEFAULT: "0px",
        md: "0px",
        lg: "0px",
        xl: "0px",
        "2xl": "0px",
        "3xl": "0px",
        full: "0px",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
