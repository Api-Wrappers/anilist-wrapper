import { defineConfig } from "tsdown";

export default defineConfig({
	entry: "./src/index.ts",
	platform: "neutral",
	target: "es2022",
	format: ["esm", "cjs"],
	outDir: "./dist",
	dts: true,
	deps: { neverBundle: true },
	clean: true,
	fixedExtension: true,
});
