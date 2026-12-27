import { describe, expect, it } from "bun:test";
import { type FieldNode, type OperationDefinitionNode, parse } from "graphql";
import { type AniList, AniListOperations } from "../src";
import { setup } from "./support";

type Call = [
	operation: string,
	call: (anilist: AniList) => Promise<unknown>,
	variables: Record<string, unknown>,
];
const page = (number: number, perPage: number) => ({ page: number, perPage });

/** Every method that maps to one operation, with the variables it must send. */
const CALLS: Call[] = [
	["GetAnimeById", (a) => a.anime.getAnimeById(1), { id: 1 }],
	[
		"SearchAnime",
		(a) => a.anime.getAnimeBySearch("x"),
		{ query: "x", ...page(1, 10) },
	],
	[
		"GetAnimeByTitle",
		(a) => a.anime.getAnimeByTitle("x"),
		{ title: "x", ...page(1, 1) },
	],
	["GetAnimeTrending", (a) => a.anime.getTrendingAnime(2, 50), page(2, 50)],
	["GetAnimePopular", (a) => a.anime.getPopularAnime(), page(1, 10)],
	[
		"GetAnimeListByGenre",
		(a) => a.anime.getAnimeListByGenre("Action"),
		{ genre: "Action", ...page(1, 10) },
	],
	[
		"GetAnimeBrowse",
		(a) => a.anime.browseAnime({ format: "TV_SHORT", seasonYear: 2024 }),
		{ format: "TV_SHORT", seasonYear: 2024, ...page(1, 10) },
	],
	[
		"GetSeasonalAnime",
		(a) => a.anime.getSeasonalAnime("FALL", 2024),
		{ season: "FALL", seasonYear: 2024, ...page(1, 10) },
	],
	["GetAnimeRecommendations", (a) => a.anime.getRecommendations(1), { id: 1 }],
	["GetAnimeCharacters", (a) => a.anime.getCharacters(1), { id: 1 }],
	["GetAnimeStaff", (a) => a.anime.getStaff(1), { id: 1 }],
	["GetAnimeRelations", (a) => a.anime.getRelations(1), { id: 1 }],
	["ToggleFavoriteAnime", (a) => a.anime.toggleFavourite(1), { animeId: 1 }],
	["ToggleFavoriteAnime", (a) => a.anime.toggleFavorite(1), { animeId: 1 }],
	["GetMangaById", (a) => a.manga.getMangaById(1), { id: 1 }],
	[
		"SearchManga",
		(a) => a.manga.getMangaBySearch("x"),
		{ query: "x", ...page(1, 10) },
	],
	[
		"GetMangaByTitle",
		(a) => a.manga.getMangaByTitle("x"),
		{ title: "x", ...page(1, 1) },
	],
	["GetMangaTrending", (a) => a.manga.getMangaTrending(), page(1, 20)],
	["GetMangaPopular", (a) => a.manga.getMangaPopular(), page(1, 20)],
	[
		"GetMangaListByGenre",
		(a) => a.manga.getMangaListByGenre("Action"),
		{ genre: "Action", ...page(1, 10) },
	],
	[
		"GetMangaBrowse",
		(a) => a.manga.browseManga({ startDate: 20240131 }),
		{ startDate: 20240131, ...page(1, 10) },
	],
	[
		"GetMangaRecommendations",
		(a) => a.manga.getMangaRecommendations(1),
		{ id: 1 },
	],
	["GetMangaCharacters", (a) => a.manga.getMangaCharacters(1), { id: 1 }],
	["GetMangaStaff", (a) => a.manga.getMangaStaff(1), { id: 1 }],
	["GetMangaRelations", (a) => a.manga.getMangaRelations(1), { id: 1 }],
	["ToggleFavoriteManga", (a) => a.manga.toggleFavourite(1), { mangaId: 1 }],
	["ToggleFavoriteManga", (a) => a.manga.toggleFavorite(1), { mangaId: 1 }],
	["GetCharacterById", (a) => a.character.getCharacterById(1), { id: 1 }],
	[
		"CharactersBirthdayToday",
		(a) => a.character.getCharactersBirthdayToday(),
		page(1, 25),
	],
	[
		"ToggleFavoriteCharacter",
		(a) => a.character.toggleFavoriteCharacter(1),
		{ charID: 1 },
	],
	["GetStaffById", (a) => a.staff.getStaffById(1), { id: 1 }],
	["StaffBirthdayToday", (a) => a.staff.getStaffBirthdayToday(), page(1, 25)],
	[
		"ToggleFavoriteStaff",
		(a) => a.staff.toggleFavoriteStaff(1),
		{ staffID: 1 },
	],
	["GetStudioById", (a) => a.studio.getStudioById(1), { id: 1 }],
	[
		"SearchStudio",
		(a) => a.studio.getStudioBySearch("x"),
		{ query: "x", ...page(1, 10) },
	],
	["ToggleFavoriteStudio", (a) => a.studio.toggleFavorite(1), { studioId: 1 }],
	["GetMediaById", (a) => a.media.getMediaById(1), { id: 1 }],
	[
		"GetMediaListByUser",
		(a) => a.media.getMediaList(1, "ANIME", "PLANNING"),
		{ userId: 1, mediaType: "ANIME", status: "PLANNING" },
	],
	[
		"GetMediaListByUserByUsername",
		(a) => a.media.getMediaListByUsername("x", "MANGA"),
		{ userName: "x", mediaType: "MANGA" },
	],
	["GetGenres", (a) => a.media.getGenres(), {}],
	["GetMediaTags", (a) => a.media.getMediaTags(), {}],
	["GetAiringSchedule", (a) => a.media.getAiringSchedule(1), { id: 1 }],
	[
		"GetAiringSchedulesByMedia",
		(a) => a.media.getAiringSchedulesByMedia(1),
		{ mediaId: 1, ...page(1, 25) },
	],
	[
		"GetMediaReviews",
		(a) => a.media.getReviews(1),
		{ mediaId: 1, ...page(1, 10) },
	],
	[
		"GetRecommendationsPage",
		(a) => a.media.getRecommendationsPage(1),
		{ mediaId: 1, ...page(1, 10) },
	],
	[
		"SaveRecommendation",
		(a) => a.media.saveRecommendation(1, 2, "RATE_UP"),
		{ mediaId: 1, mediaRecommendationId: 2, rating: "RATE_UP" },
	],
	[
		"RateReview",
		(a) => a.media.rateReview(1, "UP_VOTE"),
		{ reviewId: 1, rating: "UP_VOTE" },
	],
	[
		"SaveReview",
		(a) => a.media.saveReview({ mediaId: 1, score: 80 }),
		{ mediaId: 1, score: 80 },
	],
	["DeleteReview", (a) => a.media.deleteReview(1), { id: 1 }],
	["GetMediaList", (a) => a.mediaList.getMediaList(1), { id: 1 }],
	[
		"GetMediaListByUser",
		(a) => a.mediaList.getMediaListByUser(1, "ANIME"),
		{ userId: 1, mediaType: "ANIME" },
	],
	[
		"GetMediaListByUserByUsername",
		(a) => a.mediaList.getMediaListByUsername("x", "ANIME"),
		{ userName: "x", mediaType: "ANIME" },
	],
	[
		"SaveMediaListEntry",
		(a) => a.mediaList.saveEntry({ mediaId: 1, status: "PLANNING" }),
		{ mediaId: 1, status: "PLANNING" },
	],
	[
		"UpdateMediaListEntries",
		(a) => a.mediaList.updateEntries({ ids: [1, 2], score: 8 }),
		{ ids: [1, 2], score: 8 },
	],
	["DeleteMediaListEntry", (a) => a.mediaList.deleteEntry(1), { id: 1 }],
	[
		"DeleteCustomList",
		(a) => a.mediaList.deleteCustomList("x", "ANIME"),
		{ customList: "x", type: "ANIME" },
	],
	["GetUserInfo", (a) => a.user.getUserInfo(1), { id: 1 }],
	[
		"GetUserInfoByUsername",
		(a) => a.user.getUserInfoByUsername("x"),
		{ userName: "x" },
	],
	[
		"GetUserAnimeList",
		(a) => a.user.getUserAnimeList(1),
		{ userId: 1, status: "CURRENT" },
	],
	[
		"GetUserAnimeListByUsername",
		(a) => a.user.getUserAnimeListByUsername("x", "PAUSED"),
		{ userName: "x", status: "PAUSED" },
	],
	[
		"GetUserMangaList",
		(a) => a.user.getUserMangaList(1),
		{ userId: 1, status: "CURRENT" },
	],
	[
		"GetUserMangaListByUsername",
		(a) => a.user.getUserMangaListByUsername("x"),
		{ userName: "x", status: "CURRENT" },
	],
	["GetUserList", (a) => a.user.getUserList(), page(1, 10)],
	["GetUserStatistics", (a) => a.user.getUserStatistics(1), { id: 1 }],
	[
		"GetUserStatisticsByUsername",
		(a) => a.user.getUserStatisticsByUsername("x"),
		{ userName: "x" },
	],
	[
		"GetUserReviews",
		(a) => a.user.getReviews(1),
		{ userId: 1, ...page(1, 10) },
	],
	["GetViewer", (a) => a.user.getViewer(), {}],
	["GetViewerStatistics", (a) => a.user.getViewerStatistics(), {}],
	[
		"GetFollowing",
		(a) => a.social.getFollowing(1),
		{ userId: 1, ...page(1, 25) },
	],
	[
		"GetFollowers",
		(a) => a.social.getFollowers(1),
		{ userId: 1, ...page(1, 25) },
	],
	["ToggleFollow", (a) => a.social.toggleFollow(1), { userId: 1 }],
	[
		"GetNotifications",
		(a) => a.social.getNotifications(),
		{ resetNotificationCount: false, ...page(1, 25) },
	],
	["GetActivities", (a) => a.social.getActivities(), page(1, 25)],
	["GetActivity", (a) => a.social.getActivity(1), { id: 1 }],
	[
		"GetActivityReplies",
		(a) => a.social.getActivityReplies(1),
		{ activityId: 1, ...page(1, 25) },
	],
	["GetActivityReply", (a) => a.social.getActivityReply(1), { id: 1 }],
	[
		"SaveTextActivity",
		(a) => a.social.saveTextActivity({ text: "x" }),
		{ text: "x" },
	],
	[
		"SaveMessageActivity",
		(a) => a.social.saveMessageActivity({ recipientId: 1, message: "x" }),
		{ recipientId: 1, message: "x" },
	],
	[
		"SaveActivityReply",
		(a) => a.social.saveActivityReply({ activityId: 1, text: "x" }),
		{ activityId: 1, text: "x" },
	],
	["DeleteActivity", (a) => a.social.deleteActivity(1), { id: 1 }],
	["DeleteActivityReply", (a) => a.social.deleteActivityReply(1), { id: 1 }],
	[
		"ToggleActivitySubscription",
		(a) => a.social.toggleActivitySubscription(1, true),
		{ activityId: 1, subscribe: true },
	],
	[
		"ToggleActivityPin",
		(a) => a.social.toggleActivityPin(1, false),
		{ id: 1, pinned: false },
	],
	[
		"ToggleLike",
		(a) => a.social.toggleLike(1, "THREAD"),
		{ id: 1, type: "THREAD" },
	],
	[
		"GetThreads",
		(a) => a.social.getThreads({ search: "x" }),
		{ search: "x", ...page(1, 25) },
	],
	["GetThread", (a) => a.social.getThread(1), { id: 1 }],
	[
		"GetThreadComments",
		(a) => a.social.getThreadComments(1),
		{ threadId: 1, ...page(1, 25) },
	],
	["GetThreadComment", (a) => a.social.getThreadComment(1), { id: 1 }],
	["SaveThread", (a) => a.social.saveThread({ title: "x" }), { title: "x" }],
	[
		"SaveThreadComment",
		(a) => a.social.saveThreadComment({ threadId: 1, comment: "x" }),
		{ threadId: 1, comment: "x" },
	],
	["DeleteThread", (a) => a.social.deleteThread(1), { id: 1 }],
	["DeleteThreadComment", (a) => a.social.deleteThreadComment(1), { id: 1 }],
	[
		"ToggleThreadSubscription",
		(a) => a.social.toggleThreadSubscription(1, true),
		{ threadId: 1, subscribe: true },
	],
	["GetSiteStatistics", (a) => a.social.getSiteStatistics(), {}],
	["GetMarkdown", (a) => a.social.getMarkdown("**x**"), { markdown: "**x**" }],
];

const operationOf = (query: string) =>
	parse(query).definitions[0] as OperationDefinitionNode;

describe("services", () => {
	it.each(CALLS)("%s", async (operation, call, variables) => {
		const data = { [operation]: true };
		const { anilist, last } = setup([data]);
		expect(await call(anilist)).toEqual(data);
		expect(operationOf(last().query).name?.value).toBe(operation);
		expect(JSON.parse(JSON.stringify(last().variables))).toEqual(variables);
	});

	it("covers every operation", () => {
		const covered = new Set(CALLS.map(([operation]) => `${operation}Document`));
		const others = Object.keys(AniListOperations).filter(
			(name) => !covered.has(name),
		);
		expect(others).toEqual([
			"GetMediaByIdsDocument",
			"GetMediaListEntryDocument",
		]);
	});
});

describe("arguments", () => {
	it("rejects bad ids and page sizes before sending anything", () => {
		const { anilist, requests } = setup();
		expect(() => anilist.anime.getAnimeById(0)).toThrow(
			"id must be a positive integer.",
		);
		expect(() => anilist.user.getUserInfo(1.5)).toThrow("userId");
		expect(() => anilist.anime.getTrendingAnime(0)).toThrow("page");
		expect(() => anilist.anime.getTrendingAnime(1, 51)).toThrow(
			"perPage can be at most 50, AniList's maximum.",
		);
		expect(() => anilist.mediaList.updateEntries({ ids: [] })).toThrow(
			"at least one id",
		);
		expect(() => anilist.mediaList.saveEntry({} as never)).toThrow(
			"needs a mediaId or an id",
		);
		expect(requests).toHaveLength(0);
	});
});

describe("media.getMany", () => {
	it("asks for 50 at a time and keeps the order of the ids", async () => {
		const ids = Array.from({ length: 120 }, (_, index) => 120 - index);
		const { anilist, sent } = setup([
			({ body }) => {
				const asked = (body as { variables: { ids: number[] } }).variables.ids;
				const media = asked.filter((id) => id !== 7).map((id) => ({ id }));
				return Response.json({ data: { Page: { media: media.reverse() } } });
			},
		]);
		const media = await anilist.media.getMany([...ids, 120]);
		expect(media.map(({ id }) => id)).toEqual(ids.filter((id) => id !== 7));
		expect(
			sent().map(({ variables }) => (variables.ids as number[]).length),
		).toEqual([50, 50, 20]);
	});

	it("returns only the selected fields, and always the id", async () => {
		const { anilist, last } = setup([
			{ Page: { media: [{ id: 1, episodes: 26 }] } },
		]);
		const [anime] = await anilist.media.getMany([1], {
			select: { episodes: true },
		});
		expect(anime?.id satisfies number | undefined).toBe(1);
		expect(anime?.episodes).toBe(26);
		expect(last().query).toEndWith("{media(id_in:$ids){episodes id}}}");
	});

	it("sends nothing for no ids", async () => {
		const { anilist, requests } = setup();
		expect(await anilist.media.getMany([])).toEqual([]);
		expect(requests).toHaveLength(0);
	});
});

describe("mediaList.getEntry", () => {
	it("returns the entry, or null when the media isn't on the list", async () => {
		const { anilist, last } = setup([
			{ Viewer: { id: 9 }, Media: { mediaListEntry: { progress: 3 } } },
			{ Viewer: { id: 9 }, Media: { mediaListEntry: null } },
		]);
		const entry = await anilist.mediaList.getEntry(1, {
			select: { progress: true },
		});
		expect(entry?.progress).toBe(3);
		expect(last().query).toBe(
			"query GetMediaListEntry($mediaId:Int!){Viewer{id}Media(id:$mediaId){mediaListEntry{progress}}}",
		);
		expect(await anilist.mediaList.getEntry(2)).toBeNull();
	});
});

describe("select", () => {
	const lastRoot = (query: string) =>
		operationOf(query).selectionSet.selections.at(-1) as FieldNode;

	it("keeps the operation's own arguments and drops its fragments", async () => {
		const { anilist, last } = setup();
		await anilist.anime.browseAnime({ genre: "Action" }, 1, 5, {
			select: {
				Page: { pageInfo: { hasNextPage: true }, media: { id: true } },
			},
		});
		expect(last().query).toBe(
			"query GetAnimeBrowse($genre:String$format:MediaFormat$status:MediaStatus$seasonYear:Int$page:Int=1$perPage:Int=10)" +
				"{Page(page:$page perPage:$perPage){pageInfo{hasNextPage} media(genre:$genre format:$format status:$status seasonYear:$seasonYear type:ANIME sort:POPULARITY_DESC isAdult:false){id}}}",
		);
	});

	it("prints field arguments and union members", async () => {
		const { anilist, last } = setup();
		await anilist.anime.getAnimeById(1, {
			select: {
				Media: {
					description: { $args: { asHtml: false } },
					characters: {
						$args: { sort: ["ROLE", "ID"], perPage: 5, role: undefined },
						nodes: { id: true },
					},
				},
			},
		});
		expect(last().query).toBe(
			"query GetAnimeById($id:Int!){Media(id:$id type:ANIME){description(asHtml:false) characters(sort:[ROLE ID] perPage:5){nodes{id}}}}",
		);

		await anilist.social.getActivity(1, {
			select: {
				Activity: {
					__typename: true,
					$on: { TextActivity: { text: true }, ListActivity: { status: true } },
				},
			},
		});
		expect(lastRoot(last().query).name.value).toBe("Activity");
		expect(last().query).toEndWith(
			"{__typename ... on TextActivity{text} ... on ListActivity{status}}}",
		);
	});

	it.each<[string, object]>([
		["the lower-case key of 4.x", { media: { id: true } }],
		["two roots", { Media: { id: true }, Page: {} }],
		["nothing", {}],
		["no fields", { Media: {} }],
		["no nested fields", { Media: { title: {} } }],
		["false", { Media: { id: false } }],
		["a list", { Media: ["id"] }],
		["a bad name", { Media: { "id}": true } }],
		[
			"a bad argument name",
			{ Media: { reviews: { $args: { "a)": 1 }, nodes: { id: true } } } },
		],
		[
			"a bad argument",
			{ Media: { reviews: { $args: { sort: "ID) {" }, nodes: { id: true } } } },
		],
		["a bad type name", { Media: { $on: { "X{": { id: true } } } }],
	])("rejects %s", (_name, select) => {
		const { anilist, requests } = setup();
		expect(() =>
			anilist.anime.getAnimeById(1, { select: select as never }),
		).toThrow(TypeError);
		expect(requests).toHaveLength(0);
	});

	it("rejects pages without their list, or with another one", () => {
		const { anilist } = setup();
		const search = (Page: object) => () =>
			anilist.anime.getAnimeBySearch("x", 1, 1, {
				select: { Page } as never,
			});
		expect(search({ pageInfo: { total: true } })).toThrow(
			"select.Page must include media.",
		);
		expect(search({ media: { id: true }, users: { id: true } })).toThrow(
			"select.Page.users is not part of this request",
		);
	});
});
