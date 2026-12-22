import type { Config } from "tailwindcss";

/**
 * Telegram Mini Apps expose theme colors through CSS variables injected on the
 * <html> element (e.g. --tg-theme-bg-color). We map those onto Tailwind tokens
 * so the UI adapts automatically to the user's Telegram theme (light/dark).
 */
const token = (name: string) =>
  `color-mix(in srgb, var(--ui-${name}) calc(<alpha-value> * 100%), transparent)`;

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Colores de interfaz (globals.css). En la MiniApp salen del tema de
        // Telegram; en el panel, de la paleta propia de `.admin`.
        panel: token("panel"),
        panelSoft: token("panel-soft"),
        ink: token("ink"),
        muted: token("muted"),
        borderSoft: token("border"),
        accent: token("accent"),
        danger: token("danger"),
        success: token("success"),
        warning: token("warning"),
        tg: {
          bg: "var(--tg-theme-bg-color, #ffffff)",
          secondaryBg: "var(--tg-theme-secondary-bg-color, #f4f4f5)",
          text: "var(--tg-theme-text-color, #0f0f0f)",
          // Algo más oscuro que el de Telegram: el original no llega al contraste mínimo.
          hint: "color-mix(in srgb, var(--tg-theme-hint-color, #5c6166) 78%, var(--tg-theme-text-color, #0f0f0f))",
          link: "var(--tg-theme-link-color, #2481cc)",
          button: "var(--tg-theme-button-color, #2481cc)",
          buttonText: "var(--tg-theme-button-text-color, #ffffff)",
          destructive: "var(--tg-theme-destructive-text-color, #df3f40)",
        },
      },
      borderRadius: {
        card: "10px",
      },
      boxShadow: {
        soft: "0 1px 2px rgb(0 0 0 / 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
