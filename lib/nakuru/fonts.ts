import localFont from "next/font/local";

/**
 * Self-hosted variable Bricolage Grotesque — same file as legacy `@font-face` in `public/fonts/`.
 * `--font-body` is aliased to it in `app/nakuru/styles.css`.
 */
export const fontDisplay = localFont({
  src: "../../public/fonts/bricolage-grotesque-latin.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "200 800",
  adjustFontFallback: "Arial",
});

export const nakuruFontClassName = fontDisplay.variable;
