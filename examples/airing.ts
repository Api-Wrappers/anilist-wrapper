/**
 * The most popular anime airing now, and when their next episodes air.
 *
 * Run with:
 *   bun examples/airing.ts
 */
import { AniList } from "@api-wrappers/anilist-wrapper";

const anilist = new AniList();

const { Page } = await anilist.anime.browseAnime(
	{ status: "RELEASING" },
	1,
	10,
	{
		select: {
			Page: {
				media: {
					title: { userPreferred: true },
					nextAiringEpisode: { episode: true, airingAt: true },
				},
			},
		},
	},
);

for (const anime of Page?.media ?? []) {
	const next = anime?.nextAiringEpisode;
	const when = next
		? `episode ${next.episode} on ${new Date(next.airingAt * 1_000).toLocaleString()}`
		: "no episode scheduled";
	console.log(`- ${anime?.title?.userPreferred}: ${when}`);
}
