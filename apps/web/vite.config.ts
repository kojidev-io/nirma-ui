import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

import { readFileSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";

// Versi yang tampil di sidebar mengikuti versi @kojidev-io/nirma-ui (yang dirilis ke npm lewat changesets).
const uiPkg = JSON.parse(readFileSync(new URL("../../packages/ui/package.json", import.meta.url), "utf8")) as { version: string };

export default defineConfig({
  plugins: [react()],
  define: {
    __UI_VERSION__: JSON.stringify(uiPkg.version)
  },
  resolve: {
    alias: {
      "@kojidev-io/nirma-ui": fileURLToPath(new URL("../../packages/ui/src/index.ts", import.meta.url))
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
