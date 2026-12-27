import { describe, expect, it } from "bun:test";
import { inspect } from "node:util";
import {
	AniList,
	AniListConnection,
	Anilist,
	AnimeService,
	createCachePlugin,
	gql,
	isAuthError,
	isGraphQLRequestError,
	isNotFoundError,
	isRateLimitError,
	type TypedDocument,
} from "../src";
import { failure, setup } from "./support";

const rateLimited = (seconds: number) =>
	failure(429, "Too Many Requests.", { "retry-after": String(seconds) });

describe("connection", () => {
	it("posts to AniList without a token by default", async () => {
		const { anilist, requests } = setup();
		await anilist.media.getGenres();
		expect(requests[0]?.url).toBe("https://graphql.anilist.co");
		expect(requests[0]?.method).toBe("POST");
		expect(requests[0]?.headers).not.toHaveProperty("authorization");
	});

	it("takes a token, or a function that is asked for every request", async () => {
		const { sent, anilist } = setup([{}], { token: "one" });
		await anilist.media.getGenres();
		expect(sent()[0]?.authorization).toBe("Bearer one");

		let count = 0;
		const dynamic = setup([{}], { token: async () => `token-${++count}` });
		await dynamic.anilist.media.getGenres();
		await dynamic.anilist.media.getGenres();
		expect(dynamic.sent().map(({ authorization }) => authorization)).toEqual([
			"Bearer token-1",
			"Bearer token-2",
		]);
	});

	it("acts for another user over the same connection", async () => {
		const { anilist, sent } = setup([{}], { token: "one" });
		const other = anilist.withToken("two");
		await other.user.getViewer();
		await anilist.user.getViewer();
		expect(sent().map(({ authorization }) => authorization)).toEqual([
			"Bearer two",
			"Bearer one",
		]);
	});

	it("doesn't print the token", () => {
		const anilist = new AniList("secret-token");
		expect(inspect(anilist, { depth: 9 })).not.toContain("secret-token");
	});

	it("keeps the old spelling of the class", () => {
		expect(Anilist).toBe(AniList);
	});

	it("runs one service on its own", async () => {
		const connection = new AniListConnection({
			rateLimit: false,
			fetch: async () => Response.json({ data: { Media: { id: 1 } } }),
		});
		const { Media } = await new AnimeService(connection).getAnimeById(1);
		expect(Media?.id).toBe(1);
	});

	it("passes the request settings of every method on", async () => {
		const { anilist, requests } = setup();
		const signal = AbortSignal.timeout(60_000);
		await anilist.anime.getTrendingAnime(1, 5, {
			headers: { "x-test": "1" },
			signal,
			tags: ["trending"],
			timeoutMs: 1234,
		});
		expect(requests[0]).toMatchObject({
			headers: { "x-test": "1" },
			tags: ["trending"],
			timeoutMs: 1234,
		});
		expect(requests[0]?.body).not.toHaveProperty("signal");
	});

	it("stops when the signal aborts", async () => {
		const { anilist, requests } = setup();
		const reason = new Error("changed my mind");
		const call = anilist.anime.getAnimeById(1, {
			signal: AbortSignal.abort(reason),
		});
		expect(call).rejects.toBe(reason);
		await call.catch(() => {});
		expect(requests).toHaveLength(0);
	});
});

describe("graphql.request", () => {
	it("sends raw documents once per fragment", async () => {
		const { anilist, last } = setup([{ Media: { id: 1 } }]);
		const FIELDS = "fragment Fields on Media { id }";
		const data = await anilist.graphql.request<{ Media: { id: number } }>(
			`query One($id: Int) { Media(id: $id) { ...Fields } } ${FIELDS} ${FIELDS}`,
			{ id: 1 },
			{ operationName: "One" },
		);
		expect(data.Media.id).toBe(1);
		expect(last()).toMatchObject({
			operationName: "One",
			variables: { id: 1 },
		});
		expect(last().query.match(/fragment Fields/g)).toHaveLength(1);
	});

	it("takes types from a typed document", async () => {
		const { anilist } = setup([{ Media: { id: 1 } }]);
		const document = new String("query { Media { id } }") as unknown as {
			toString(): string;
		} & TypedDocument<{ Media: { id: number } }, { id: number }>;
		const { Media } = await anilist.graphql.request(document, { id: 1 });
		expect(Media.id satisfies number).toBe(1);
	});
});

describe("errors", () => {
	it.each([
		[400, "Invalid token"],
		[401, "Unauthorized."],
	])("throws AuthError for %i %s", async (status, message) => {
		const { anilist } = setup([failure(status, message)]);
		const error = await anilist.user.getViewer().catch((error) => error);
		expect(isAuthError(error)).toBe(true);
		expect(error).toMatchObject({ message, status });
		expect(isGraphQLRequestError(error.cause)).toBe(true);
	});

	it("throws NotFoundError for media that doesn't exist", async () => {
		const { anilist } = setup([failure(404, "Not Found.")]);
		const error = await anilist.anime.getAnimeById(1).catch((error) => error);
		expect(isNotFoundError(error)).toBe(true);
		expect(error).toMatchObject({ message: "Not Found.", status: 404 });
	});

	it.each([
		[400, 'Cannot query field "nope" on type "Media".'],
		[403, "The AniList API has been temporarily disabled."],
	])("keeps %i as a GraphQLRequestError", async (status, message) => {
		const { anilist } = setup([failure(status, message)]);
		const error = await anilist.anime.getAnimeById(1).catch((error) => error);
		expect(isGraphQLRequestError(error)).toBe(true);
		expect(isAuthError(error)).toBe(false);
		expect(error.graphqlErrors[0].message).toBe(message);
	});
});

describe("retries", () => {
	const broken = () => failure(500, "Internal Server Error");
	const ok = { ok: true };

	it("repeats reads", async () => {
		const { anilist, requests } = setup([broken(), broken(), ok]);
		await anilist.anime.getAnimeById(1);
		expect(requests).toHaveLength(3);
	});

	it("never repeats a toggle, which would undo it, or a new post", async () => {
		const calls: Array<(anilist: AniList) => Promise<unknown>> = [
			(a) => a.anime.toggleFavourite(1),
			(a) => a.manga.toggleFavorite(1),
			(a) => a.character.toggleFavoriteCharacter(1),
			(a) => a.staff.toggleFavoriteStaff(1),
			(a) => a.studio.toggleFavorite(1),
			(a) => a.social.toggleFollow(1),
			(a) => a.social.toggleLike(1, "THREAD"),
			(a) => a.social.toggleActivityPin(1),
			(a) => a.social.saveTextActivity({ text: "hi" }),
			(a) => a.media.saveReview({ mediaId: 1, body: "..." }),
		];
		for (const call of calls) {
			const { anilist, requests } = setup([broken(), ok]);
			await call(anilist).catch(() => {});
			expect(requests).toHaveLength(1);
		}
	});

	it("repeats changes that end up the same", async () => {
		const calls: Array<(anilist: AniList) => Promise<unknown>> = [
			(a) => a.mediaList.saveEntry({ mediaId: 1, progress: 2 }),
			(a) => a.mediaList.updateEntries({ ids: [1], progress: 2 }),
			(a) => a.mediaList.deleteEntry(1),
			(a) => a.social.saveTextActivity({ id: 1, text: "hi" }),
			(a) => a.social.toggleActivityPin(1, true),
			(a) => a.media.rateReview(1, "UP_VOTE"),
		];
		for (const call of calls) {
			const { anilist, requests } = setup([broken(), ok]);
			await call(anilist);
			expect(requests).toHaveLength(2);
		}
	});

	it("sends a rate-limited toggle once more, after the wait", async () => {
		const { anilist, requests } = setup([rateLimited(1), ok]);
		const started = Date.now();
		await anilist.social.toggleFollow(1);
		expect(requests).toHaveLength(2);
		expect(Date.now() - started).toBeGreaterThanOrEqual(990);
	});

	it("gives up on a toggle that stays rate-limited or would wait too long", async () => {
		const stuck = setup([rateLimited(0.01)]);
		const error = await stuck.anilist.social.toggleFollow(1).catch((e) => e);
		expect(isRateLimitError(error)).toBe(true);
		expect(stuck.requests).toHaveLength(2);

		const long = setup([rateLimited(3600)]);
		await long.anilist.social.toggleFollow(1).catch(() => {});
		expect(long.requests).toHaveLength(1);
	});
});

describe("rate limit", () => {
	const limited = (limit: number, remaining: number) =>
		Response.json(
			{ data: {} },
			{
				headers: {
					"x-ratelimit-limit": String(limit),
					"x-ratelimit-remaining": String(remaining),
				},
			},
		);

	it("waits for a new minute once AniList says nothing is left", async () => {
		let time = 0;
		const waits: number[] = [];
		const { anilist, requests } = setup([limited(30, 0), limited(30, 29)], {
			rateLimit: {
				now: () => time,
				wait: async (ms) => {
					waits.push(ms);
					time += ms;
				},
			},
		});
		await anilist.media.getGenres();
		expect(waits).toEqual([]);
		await anilist.media.getGenres();
		expect(waits).toEqual([61_000]);
		expect(requests).toHaveLength(2);
	});

	it("keeps to its own guess until AniList reported a limit", async () => {
		let time = 0;
		let waits = 0;
		const { anilist, requests } = setup([{}], {
			rateLimit: {
				initialLimit: 3,
				now: () => time,
				wait: async (ms) => {
					waits++;
					time += ms;
				},
			},
		});
		const calls = Array.from({ length: 4 }, () => anilist.media.getGenres());
		await Promise.all(calls);
		expect(requests).toHaveLength(4);
		expect(waits).toBe(1);
	});

	it("spreads bursts, which AniList refuses", async () => {
		const { anilist, requests } = setup([{}], { rateLimit: {} });
		const calls = Array.from({ length: 6 }, () => anilist.media.getGenres());
		await Bun.sleep(100);
		expect(requests).toHaveLength(5);
		await Promise.all(calls);
		expect(requests).toHaveLength(6);
	});

	it("keeps working for other clients once one is disposed", async () => {
		const first = setup([{}], { rateLimit: undefined });
		const second = setup([{}], { rateLimit: undefined });
		await first.anilist.media.getGenres();
		await first.anilist.dispose();
		await second.anilist.media.getGenres();
		expect(second.requests).toHaveLength(1);
	});
});

describe("cache", () => {
	const plugins = () => [createCachePlugin({ methods: ["POST"] })];

	it("keeps users apart, and never answers a change", async () => {
		const { anilist, requests } = setup([{}], { plugins: plugins() });
		await anilist.withToken("one").user.getViewer();
		await anilist.withToken("one").user.getViewer();
		expect(requests).toHaveLength(1);
		await anilist.withToken("two").user.getViewer();
		expect(requests).toHaveLength(2);

		await anilist.mediaList.saveEntry({ mediaId: 1, progress: 1 });
		await anilist.mediaList.saveEntry({ mediaId: 1, progress: 1 });
		await anilist.social.toggleFollow(1);
		await anilist.social.toggleFollow(1);
		await anilist.graphql.request(
			gql`mutation { ToggleFollow(userId: 1) { id } }`,
		);
		await anilist.graphql.request(
			gql`mutation { ToggleFollow(userId: 1) { id } }`,
		);
		expect(requests).toHaveLength(8);
	});

	it("always sends a request that marks notifications as read", async () => {
		const { anilist, requests } = setup([{}], { plugins: plugins() });
		const read = { resetNotificationCount: true };
		await anilist.social.getNotifications(1, 25, read);
		await anilist.social.getNotifications(1, 25, read);
		expect(requests).toHaveLength(2);
	});
});
