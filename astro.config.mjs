import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://darashi.github.io",
  base: "/renkyu-maker",

  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
