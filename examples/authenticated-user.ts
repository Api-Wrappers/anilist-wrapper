/**
 * The signed-in user's profile and the anime they're watching. Changes nothing.
 *
 * Get a token as described in docs/authentication.md, then run with:
 *   ANILIST_TOKEN=your_token bun examples/authenticated-user.ts
 */
import {
	AniList,
	getListEntries,
	getTitle,
} from "@api-wrappers/anilist-wrapper";

const token = process.env.ANILIST_TOKEN;
if (!token) throw new Error("Set ANILIST_TOKEN before running this example.");

const anilist = new AniList(token);

const { Viewer } = await anilist.user.getViewer();
if (!Viewer) throw new Error("AniList returned no user for this token.");
console.log(`${Viewer.name}: ${Viewer.siteUrl ?? "no profile URL"}`);

const { MediaListCollection } = await anilist.user.getUserAnimeListByUsername(
	Viewer.name,
	"CURRENT",
);
console.log("\nWatching");
for (const entry of getListEntries(MediaListCollection)) {
	console.log(`- ${getTitle(entry.media)}: episode ${entry.progress ?? 0}`);
}
