import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@pradnyakuswara/ui": fileURLToPath(new URL("../../packages/ui/src/index.ts", import.meta.url))
    }
  },
  server: {
    port: 3000,
    open: false
  },
  // Used by `vite preview` (e.g. inside Docker): listen on all interfaces and accept any Host header
  preview: {
    host: true,
    port: 4173,
    allowedHosts: true
  }
});
