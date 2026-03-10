import { defineConfig } from "tsdown";
import pkg from "./package.json" with { type: "json" };

export default defineConfig({
  entry: ["./src/index.ts"],
  format: ["cjs", "esm"],
  target: "es2022",
  platform: "node",
  fixedExtension: false,
  dts: {
    parallel: true,
  },
  sourcemap: true,
  unbundle: true,
  define: {
    __PKG_VERSION__: JSON.stringify(pkg.version),
  },
});
