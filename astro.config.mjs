// @ts-check
import { defineConfig, fontProviders } from "astro/config";

const glyphs = [
  // Printable ASCII.
  ...Array.from({ length: 0x7f - 0x20 }, (_, i) => String.fromCodePoint(0x20 + i)),
  ..."\u00a0·–—‘’“”…•",
  ..."áäéöüß",
];

export default defineConfig({
  site: "https://jurajpovinec.com",
  build: { inlineStylesheets: "always" },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Saira",
      cssVariable: "--font-sans",
      weights: ["400 600"],
      styles: ["normal"],
      fallbacks: ["system-ui", "sans-serif"],
      options: {
        experimental: { glyphs, variableAxis: { wdth: [["100", "100"]] } },
      },
    },
  ],
});
