import type {
	AniList,
	Media,
	MediaListCollectionSelect,
	MediaListStatus,
	MediaSelect,
	SelectedMedia,
	SelectedMediaListCollection,
} from "../src";
import { MediaFormat, paginate } from "../src";

type Equal<A, B> =
	(<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
		? true
		: false;
const expectType = <T extends true>(_: T) => {};
type Awaited1<T extends (...args: never) => unknown> = Awaited<ReturnType<T>>;

declare const anilist: AniList;

// ── Selections kept in a variable ─────────────────────────────────────────────

const FIELDS = {
	id: true,
	title: { userPreferred: true },
	countryOfOrigin: true,
	characters: { $args: { sort: ["ROLE"], perPage: 5 }, nodes: { id: true } },
	description: { $args: { asHtml: false } },
} as const satisfies MediaSelect;

declare const media: SelectedMedia<typeof FIELDS>;
expectType<Equal<typeof media.id, number>>(true);
expectType<
	Equal<NonNullable<typeof media.title>, { userPreferred: string | null }>
>(true);
expectType<Equal<typeof media.countryOfOrigin, string | null>>(true);
expectType<Equal<typeof media.description, string | null>>(true);
expectType<
	Equal<
		NonNullable<NonNullable<typeof media.characters>["nodes"]>,
		Array<{ id: number } | null>
	>
>(true);
// @ts-expect-error episodes wasn't selected
media.episodes;
// @ts-expect-error directives aren't fields
media.characters?.$args;

// @ts-expect-error scalars have no fields
({ countryOfOrigin: {} }) satisfies MediaSelect;
// @ts-expect-error not an AniList field
({ nope: true }) satisfies MediaSelect;
// @ts-expect-error not a sort order
({ characters: { $args: { sort: ["NOPE"] } } }) satisfies MediaSelect;

// Lists in lists keep every layer.
const LISTS = {
	customLists: { id: true },
} satisfies MediaListCollectionSelect;
declare const lists: SelectedMediaListCollection<typeof LISTS>;
expectType<
	Equal<
		typeof lists.customLists,
		Array<Array<{ id: number } | null> | null> | null
	>
>(true);

// ── Method results ────────────────────────────────────────────────────────────

async function results() {
	const byDefault = await anilist.anime.getAnimeById(1);
	expectType<
		Equal<NonNullable<typeof byDefault.Media>["episodes"], number | null>
	>(true);

	const withSettings = await anilist.anime.getAnimeById(1, { timeoutMs: 1 });
	expectType<Equal<typeof withSettings, typeof byDefault>>(true);

	const { Media } = await anilist.anime.getAnimeById(1, {
		select: { Media: { episodes: true } },
	});
	expectType<Equal<typeof Media, { episodes: number | null } | null>>(true);

	// @ts-expect-error the key AniList uses is Media
	await anilist.anime.getAnimeById(1, { select: { media: { id: true } } });
	// @ts-expect-error a page needs its list
	await anilist.anime.getTrendingAnime(1, 1, { select: { Page: {} } });

	const search = await anilist.anime.getAnimeBySearch("x", 1, 1, {
		select: { Page: { media: { id: true } } },
	});
	expectType<
		Equal<
			typeof search.Page,
			{ media: Array<{ id: number } | null> | null } | null
		>
	>(true);

	const [one] = await anilist.media.getMany([1]);
	expectType<Equal<NonNullable<typeof one>["episodes"], number | null>>(true);
	const [few] = await anilist.media.getMany([1], {
		select: { title: { romaji: true } },
	});
	expectType<Equal<NonNullable<typeof few>["id"], number>>(true);
	// @ts-expect-error episodes wasn't selected
	few?.episodes;

	const entry = await anilist.mediaList.getEntry(1);
	expectType<
		Equal<NonNullable<typeof entry>["status"], MediaListStatus | null>
	>(true);
}

// ── Unions ────────────────────────────────────────────────────────────────────

async function unions() {
	const { Activity } = await anilist.social.getActivity(1);
	if (Activity?.__typename === "TextActivity") {
		expectType<Equal<typeof Activity.text, string | null>>(true);
	}

	const selected = await anilist.social.getActivity(1, {
		select: {
			Activity: {
				__typename: true,
				$on: { TextActivity: { text: true }, ListActivity: { status: true } },
			},
		},
	});
	const activity = selected.Activity;
	if (activity?.__typename === "TextActivity") {
		expectType<Equal<typeof activity.text, string | null>>(true);
		// @ts-expect-error only list activities have a status
		activity.status;
	}
	if (activity?.__typename === "MessageActivity") {
		// @ts-expect-error nothing was selected for messages
		activity.message;
	}
}

// ── Enums ─────────────────────────────────────────────────────────────────────

anilist.mediaList.saveEntry({ mediaId: 1, status: "PLANNING" });
anilist.mediaList.getMediaListByUser(1, "ANIME", "CURRENT");
anilist.anime.browseAnime({ format: MediaFormat.Tv });
// @ts-expect-error not a status
anilist.mediaList.saveEntry({ mediaId: 1, status: "planning" });
// @ts-expect-error needs a mediaId or an id
anilist.mediaList.saveEntry({ status: "PLANNING" });

// ── Paging ────────────────────────────────────────────────────────────────────

const threads = paginate((page) => anilist.social.getThreads({}, page, 50));
expectType<Equal<Awaited1<typeof threads.all>[number]["title"], string | null>>(
	true,
);
const ids = paginate((page) =>
	anilist.anime.getTrendingAnime(page, 50, {
		select: { Page: { pageInfo: { hasNextPage: true }, media: { id: true } } },
	}),
);
expectType<Equal<Awaited1<typeof ids.all>, Array<{ id: number }>>>(true);

// Every schema type can be written by hand, without a __typename.
declare const title: Media["title"];
expectType<
	Equal<
		undefined extends NonNullable<typeof title>["__typename"] ? true : false,
		true
	>
>(true);

export { results, unions };
