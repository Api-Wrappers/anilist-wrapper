/**
 * Typechecks every TypeScript code block in README.md, llms.txt and docs/, and examples/,
 * against the package source, so documented examples keep compiling as the API changes.
 *
 * Blocks that use `anilist` without creating it get an `AniList` declaration.
 * Blocks whose first line starts with `// 4.x` show removed APIs and are skipped,
 * and so is the guide to 4.0.
 */
import {
	mkdirSync,
	readdirSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(import.meta.dir, "..");
const OUT_DIR = join(ROOT, ".doc-snippets");
const CODE_BLOCK = /```(?:typescript|ts)\n([\s\S]*?)```/g;
const SKIP_MARKER = "// 4.x";
const OLD_GUIDE = "migrating-to-v4.md";
const ANILIST_DECLARATION = `import type * as __anilist from "@api-wrappers/anilist-wrapper";\ndeclare const anilist: __anilist.AniList;\n`;

const markdownFiles = (dir: string): string[] =>
	readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) return markdownFiles(path);
		return entry.name.endsWith(".md") && entry.name !== OLD_GUIDE ? [path] : [];
	});

rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(OUT_DIR);

const sources = new Map<string, string>();
for (const file of [
	join(ROOT, "README.md"),
	join(ROOT, "llms.txt"),
	...markdownFiles(join(ROOT, "docs")),
]) {
	const markdown = readFileSync(file, "utf8");
	for (const match of markdown.matchAll(CODE_BLOCK)) {
		const code = match[1] ?? "";
		if (code.trimStart().startsWith(SKIP_MARKER)) continue;
		const line = markdown.slice(0, match.index).split("\n").length;
		const location = `${relative(ROOT, file)}:${line}`;
		const needsClient =
			code.includes("anilist.") && !code.includes("const anilist");
		const snippet = `${code}\nexport {};\n${needsClient ? ANILIST_DECLARATION : ""}`;
		const name = `${String(sources.size + 1).padStart(3, "0")}.ts`;
		writeFileSync(join(OUT_DIR, name), snippet);
		sources.set(name, location);
	}
}

writeFileSync(
	join(OUT_DIR, "tsconfig.json"),
	JSON.stringify({
		extends: "../tsconfig.json",
		compilerOptions: {
			rootDir: "..",
			paths: { "@api-wrappers/anilist-wrapper": ["../src/index.ts"] },
		},
		include: ["./*.ts", "../examples/*.ts"],
		exclude: [],
	}),
);

const tsc = Bun.spawnSync(
	[
		"bunx",
		"tsc",
		"-p",
		join(OUT_DIR, "tsconfig.json"),
		"--noEmit",
		"--pretty",
		"false",
	],
	{
		cwd: ROOT,
	},
);
const output = tsc.stdout
	.toString()
	.replace(
		/\.doc-snippets\/(\d{3}\.ts)\((\d+),\d+\)/g,
		(_, name: string, row: string) =>
			`${sources.get(name)} (snippet line ${row})`,
	);

rmSync(OUT_DIR, { recursive: true, force: true });

if (tsc.exitCode !== 0) {
	console.error(output);
	process.exit(1);
}
console.log(`Typechecked ${sources.size} documentation snippets.`);
