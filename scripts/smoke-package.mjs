/** Installs the packed package in an empty project and runs it on Node and Bun. */
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// npm and bun are `.cmd` files on Windows, which only start through a shell.
const shell = process.platform === "win32";
const consumer = mkdtempSync(join(tmpdir(), "anilist-wrapper-"));
const run = (command, args) =>
	execFileSync(command, args, { cwd: consumer, stdio: "inherit", shell });

const useClient = `
const client = new AniList({
	fetch: async () => Response.json({ data: { Media: { episodes: 26 } } }),
});
const anime = client.anime.getAnimeById(1).then(({ Media }) => {
	if (Media.episodes !== 26) throw new Error("Unexpected response");
	return client.dispose();
});
`;

try {
	const output = execFileSync(
		"npm",
		[
			"pack",
			"--json",
			"--pack-destination",
			shell ? `"${consumer}"` : consumer,
		],
		{ encoding: "utf8", shell },
	);
	const [{ filename }] = JSON.parse(output);

	writeFileSync(join(consumer, "package.json"), '{ "private": true }');
	writeFileSync(
		join(consumer, "esm.mjs"),
		`import { AniList } from "@api-wrappers/anilist-wrapper";${useClient}await anime;\n`,
	);
	writeFileSync(
		join(consumer, "cjs.cjs"),
		`const { AniList } = require("@api-wrappers/anilist-wrapper");${useClient}`,
	);
	run("npm", ["install", "--ignore-scripts", "--no-audit", `./${filename}`]);
	run("node", ["esm.mjs"]);
	run("node", ["cjs.cjs"]);
	run("bun", ["esm.mjs"]);
	console.log("The packed package works with ESM, CommonJS, and Bun.");
} finally {
	rmSync(consumer, { recursive: true, force: true });
}
