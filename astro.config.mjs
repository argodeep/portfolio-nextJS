// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://www.arghyadeep.com",
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      fallbacks: ["ui-monospace", "monospace"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Geist",
      cssVariable: "--font-geist",
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
  vite: {
    // @ts-ignore - tailwindcss vite plugin type compatibility
    plugins: [tailwindcss()],
  },
});
