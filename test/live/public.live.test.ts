/** Public reads against AniList itself. Run with `bun run test:live`. */
import { describe, expect, it } from "bun:test";
import { AniList, isAuthError, isNotFoundError, paginate } from "../../src";

const anilist = new AniList();

describe("AniList", () => {
	it("looks up anime, manga, a character, staff and a studio", async () => {
		const [anime, manga, character, staff, studio] = await Promise.all([
			anilist.anime.getAnimeById(1),
			anilist.manga.getMangaById(30013),
			anilist.character.getCharacterById(1),
			anilist.staff.getStaffById(95269),
			anilist.studio.getStudioById(1),
		]);
		expect(anime.Media?.title?.romaji).toBe("Cowboy Bebop");
		expect(manga.Media?.title?.romaji).toBe("ONE PIECE");
		expect(character.Character?.id).toBe(1);
		expect(staff.Staff?.id).toBe(95269);
		expect(studio.Studio?.id).toBe(1);
	});

	it("goes on to the next page", async () => {
		const found = await paginate(
			(page) => anilist.anime.getAnimeBySearch("Gundam", page, 5),
			{ maxItems: 8 },
		).all();
		expect(new Set(found.map(({ id }) => id)).size).toBe(8);
	});

	it("keeps the order of the ids", async () => {
		const media = await anilist.media.getMany([30013, 1, 5], {
			select: { id: true },
		});
		expect(media).toEqual([{ id: 30013 }, { id: 1 }, { id: 5 }]);
	});

	it("sends arguments and tells activities apart", async () => {
		const { Media } = await anilist.anime.getAnimeById(1, {
			select: {
				Media: {
					characters: { $args: { perPage: 2 }, nodes: { id: true } },
				},
			},
		});
		expect(Media?.characters?.nodes).toHaveLength(2);

		const { Page } = await anilist.social.getActivities(undefined, 1, 5);
		for (const activity of Page?.activities ?? []) {
			expect(activity?.__typename).toEndWith("Activity");
		}
	});

	it("recommends other titles", async () => {
		const [anime, manga] = await Promise.all([
			anilist.anime.getRecommendations(1),
			anilist.manga.getMangaRecommendations(30013),
		]);
		for (const { Media } of [anime, manga]) {
			const edges = Media?.recommendations?.edges ?? [];
			expect(edges.length).toBeGreaterThan(0);
			for (const edge of edges) {
				const { media, mediaRecommendation } = edge?.node ?? {};
				expect(mediaRecommendation?.id).not.toBe(media?.id);
			}
		}
	});

	it("tells errors apart", async () => {
		const missing = await anilist.anime
			.getAnimeById(999_999_999)
			.catch((error) => error);
		expect(isNotFoundError(missing)).toBe(true);
		const signedOut = await anilist.user.getViewer().catch((error) => error);
		expect(isAuthError(signedOut)).toBe(true);
	});
});
