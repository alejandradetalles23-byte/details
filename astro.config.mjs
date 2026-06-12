import node from "@astrojs/node";
import react from "@astrojs/react";
import auditLog from "@emdash-cms/plugin-audit-log";
import { defineConfig, fontProviders } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";

import tailwindcss from "@tailwindcss/vite";
import svelte from "@astrojs/svelte";

import netlify from '@astrojs/netlify';

export default defineConfig({
  // ... otras configuraciones (svelte, tailwind, etc.)
  adapter: netlify(),
  output: 'server',


  image: {
    layout: "constrained",
    responsiveStyles: true,
  },

  integrations: [react(), emdash({
    database: sqlite({ url: "file:./data.db" }),
    storage: local({
      directory: "./uploads",
      baseUrl: "/_emdash/api/media/file",
    }),
    plugins: [auditLog],
  }), svelte()],

  fonts: [
    {
      provider: fontProviders.google(),
      name: "Inter",
      cssVariable: "--font-sans",
      weights: [400, 500, 600, 700],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "JetBrains Mono",
      cssVariable: "--font-mono",
      weights: [400, 500],
      fallbacks: ["monospace"],
    },
  ],

  devToolbar: { enabled: false },

  vite: {
    plugins: [tailwindcss()],
  },
});