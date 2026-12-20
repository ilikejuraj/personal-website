// @ts-check
import { defineConfig, fontProviders } from "astro/config";

/**
 * @param {number} from
 * @param {number} to
 */
const codePoints = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i));

const glyphs = [
  ...codePoints(0x20, 0x7e),
  ...codePoints(0xc0, 0xff).filter((c) => c !== "×" && c !== "÷"),
  ..."\u00a0©°·",
  ..."–—‘’“”…•→↗",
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
