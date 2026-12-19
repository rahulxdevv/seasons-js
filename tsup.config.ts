import { defineConfig } from "tsup";

export default defineConfig([
  {
    entry: {
      index: "src/index.ts",
      "react/index": "src/react/index.ts",
    },
    format: ["esm", "cjs"],
    dts: true,
    sourcemap: true,
    clean: true,
    treeshake: true,
    external: ["react", "react/jsx-runtime"],
    outDir: "dist",
    outExtension({ format }) {
      return {
        js: format === "cjs" ? ".cjs" : ".js",
      };
    },
  },
  {
    entry: {
      seasons: "src/global.ts",
    },
    format: ["iife"],
    globalName: "SeasonsGlobal",
    minify: true,
    sourcemap: true,
    clean: false,
    treeshake: false,
    outDir: "dist",
    outExtension() {
      return {
        js: ".global.js",
      };
    },
    footer: {
      js: 'if (typeof window !== "undefined") { window.seasons = window.SeasonsGlobal.seasons; window.registerSeason = window.SeasonsGlobal.registerSeason; }',
    },
  },
]);
