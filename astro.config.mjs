// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  site: "https://www.arghyadeep.com",
  adapter: vercel(),
  env: {
    schema: {
      GITHUB_WORK_ACCOUNT: envField.string({
        context: "server",
        access: "secret",
        optional: true,
      }),
    },
  },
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
