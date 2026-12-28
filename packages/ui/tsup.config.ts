import { readdirSync, rmSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build as esbuild, type Plugin } from "esbuild";
import { defineConfig } from "tsup";

/**
 * CSS Modules untuk tsup.
 *
 * Plugin PostCSS bawaan tsup menangkap semua `*.css` dan memperlakukannya sebagai CSS global,
 * sehingga peta class di JS kosong (`styles.button === undefined`) dan nama class bertabrakan antar komponen.
 * Plugin ini memproses `*.module.css` dengan loader `local-css` milik esbuild: nama class di-hash per file
 * (mis. `Button_button`), peta class diisi di JS, dan CSS-nya tetap digabung ke `dist/index.css`.
 */
const cssModules = (): Plugin => ({
  name: "css-modules",
  setup(build) {
    const styleCache = new Map<string, string>();

    // Path virtual sengaja TIDAK diakhiri ".css" supaya tidak ditangkap plugin PostCSS tsup.
    build.onResolve({ filter: /\.module\.css$/ }, (args) => ({
      path: `${path.resolve(args.resolveDir, args.path)}?cssmodule`,
      namespace: "cssmodule",
    }));

    build.onLoad({ filter: /.*/, namespace: "cssmodule" }, async (args) => {
      const file = args.path.replace(/\?cssmodule$/, "");
      const result = await esbuild({
        stdin: {
          contents: `import styles from ${JSON.stringify(file)}; export default styles;`,
          resolveDir: path.dirname(file),
          loader: "js",
        },
        bundle: true,
        write: false,
        format: "esm",
        outdir: "out",
        loader: { ".css": "local-css" },
        logLevel: "silent",
      });
      const js = result.outputFiles.find((f) => f.path.endsWith(".js"));
      const css = result.outputFiles.find((f) => f.path.endsWith(".css"));
      if (!js) throw new Error(`css-modules: tidak ada keluaran JS untuk ${file}`);

      const styleId = `cssmodule-style:${file}?style`;
      styleCache.set(styleId, css?.text ?? "");
      return {
        contents: `import ${JSON.stringify(styleId)};\n${js.text}`,
        loader: "js",
        resolveDir: path.dirname(file),
        watchFiles: [file],
      };
    });

    build.onResolve({ filter: /^cssmodule-style:/ }, (args) => ({ path: args.path, namespace: "cssmodule-style" }));
    build.onLoad({ filter: /.*/, namespace: "cssmodule-style" }, (args) => ({
      contents: styleCache.get(args.path) ?? "",
      loader: "css",
    }));
  },
});

// ESM: satu modul per komponen, supaya bundler pemakai bisa membuang komponen yang tidak diimpor
// (`sideEffects` di package.json hanya menandai CSS). CJS tetap satu berkas.
const components = Object.fromEntries(
  readdirSync("src/components").map((name) => [`components/${name}/index`, `src/components/${name}/index.ts`]),
);

// Dua konfigurasi menulis ke folder yang sama, jadi dibersihkan sekali di sini, bukan lewat `clean`.
rmSync("dist", { recursive: true, force: true });

const shared = {
  sourcemap: true,
  minify: true,
  external: ["react", "react-dom"],
  // Next.js App Router: komponen memakai state dan context, jadi seluruh bundel adalah modul client.
  banner: { js: '"use client";' },
  esbuildPlugins: [cssModules()],
};

export default defineConfig([
  { ...shared, entry: ["src/index.ts"], format: ["cjs"], dts: true },
  {
    ...shared,
    entry: { index: "src/index.ts", ...components },
    format: ["esm"],
    splitting: true,
    dts: { entry: "src/index.ts" },
    // dist/themes.css: semua tema bawaan sebagai CSS statis, bisa dipakai tanpa JavaScript.
    // `light` dan `dark` sudah ada di styles.css.
    async onSuccess() {
      // CSS per komponen hanya salinan dari dist/index.css.
      for (const file of readdirSync("dist/components", { recursive: true, encoding: "utf8" })) {
        if (/\.css(\.map)?$/.test(file)) rmSync(path.join("dist/components", file));
      }
      const url = pathToFileURL(path.resolve("dist/index.mjs"));
      const { themes, themeToCss } = await import(`${url.href}?t=${Date.now()}`);
      const css = Object.values(themes as Record<string, { native?: boolean }>)
        .filter((theme) => !theme.native)
        .map((theme) => themeToCss(theme))
        .join("\n");
      await writeFile(path.resolve("dist/themes.css"), css);
    },
  },
]);
