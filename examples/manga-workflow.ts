/**
 * Manga lookup with only the fields it needs, and paging through a search.
 *
 * Run with:
 *   bun examples/manga-workflow.ts
 */
import { AniList, getTitle, paginate } from "@api-wrappers/anilist-wrapper";

const anilist = new AniList();

const { Media } = await anilist.manga.getMangaById(30013, {
	select: { Media: { title: { userPreferred: true }, siteUrl: true } },
});
console.log("Lookup by ID");
console.log(`- ${Media?.title?.userPreferred}: ${Media?.siteUrl}`);

const search = paginate(
	(page) => anilist.manga.getMangaBySearch("Witch", page, 10),
	{ maxItems: 15 },
);
console.log("\nSearch results from two pages");
for await (const manga of search) console.log(`- ${getTitle(manga)}`);

const relations = await anilist.manga.getMangaRelations(30013);
console.log("\nRelations");
for (const edge of relations.Media?.relations?.edges?.slice(0, 5) ?? []) {
	console.log(`- ${edge?.relationType}: ${getTitle(edge?.node)}`);
}
