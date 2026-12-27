/**
 * Anime lookup, search, and lists.
 *
 * Run with:
 *   bun examples/basic-anime.ts
 */
import { AniList, getTitle } from "@api-wrappers/anilist-wrapper";

const anilist = new AniList();

const { Media } = await anilist.anime.getAnimeById(16498);
console.log("Lookup by ID");
console.log(`- Title: ${getTitle(Media)}`);
console.log(`- Episodes: ${Media?.episodes ?? "unknown"}`);
console.log(`- URL: ${Media?.siteUrl ?? "unknown"}`);

const lists = {
	"Search results": anilist.anime.getAnimeBySearch("Fullmetal Alchemist", 1, 5),
	"Trending now": anilist.anime.getTrendingAnime(1, 5),
	"Action anime": anilist.anime.getAnimeListByGenre("Action", 1, 5),
};
for (const [label, request] of Object.entries(lists)) {
	const { Page } = await request;
	console.log(`\n${label}`);
	for (const anime of Page?.media ?? []) console.log(`- ${getTitle(anime)}`);
}
