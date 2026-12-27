import { describe, expect, it } from "bun:test";
import {
	exchangeCode,
	getAuthorizeUrl,
	getListEntries,
	getTitle,
	isAuthError,
	paginate,
	toIsoDate,
} from "../src";
import { setup } from "./support";

describe("paginate", () => {
	const pages = [
		{ Page: { pageInfo: { hasNextPage: true }, media: [{ id: 1 }, null] } },
		{
			Page: { pageInfo: { hasNextPage: true }, media: [{ id: 2 }, { id: 3 }] },
		},
		{ Page: { pageInfo: { hasNextPage: false }, media: [{ id: 4 }] } },
	];

	it("finds the list on each page and skips empty items", async () => {
		const { anilist, sent } = setup(pages);
		const media = await paginate((page) =>
			anilist.anime.getAnimeBySearch("x", page, 2),
		).all();
		expect(media.map(({ id }) => id satisfies number)).toEqual([1, 2, 3, 4]);
		expect(sent().map(({ variables }) => variables.page)).toEqual([1, 2, 3]);
	});

	it("starts at a page, stops at maxItems and gives whole pages", async () => {
		const { anilist, requests } = setup(pages);
		const load = (page: number) => anilist.anime.getTrendingAnime(page, 2);
		expect(await paginate(load, { page: 2, maxItems: 2 }).all()).toHaveLength(
			2,
		);
		expect(requests).toHaveLength(2);

		const other = setup(pages);
		for await (const { Page } of paginate((page) =>
			other.anilist.anime.getTrendingAnime(page, 2),
		).pages()) {
			expect(Page?.pageInfo?.hasNextPage).toBe(true);
			break;
		}
		expect(other.requests).toHaveLength(1);
	});

	it("says so when a selection leaves out hasNextPage", async () => {
		const { anilist } = setup([{ Page: { media: [{ id: 1 }] } }]);
		const load = (page: number) =>
			anilist.anime.getTrendingAnime(page, 2, {
				select: { Page: { media: { id: true } } },
			});
		// @ts-expect-error pageInfo.hasNextPage isn't selected
		expect(paginate(load).all()).rejects.toThrow("hasNextPage");
	});
});

describe("media helpers", () => {
	it("picks a title", () => {
		const title = { userPreferred: null, english: "Frieren", romaji: "Sousou" };
		expect(getTitle({ title })).toBe("Frieren");
		expect(getTitle({ title }, "romaji")).toBe("Sousou");
		expect(getTitle({ title }, "native")).toBe("Frieren");
		expect(getTitle({ title: null })).toBeUndefined();
		expect(getTitle(null)).toBeUndefined();
	});

	it("turns dates into ISO dates", () => {
		expect(toIsoDate({ year: 2024, month: 1, day: 5 })).toBe("2024-01-05");
		expect(toIsoDate({ year: 2024, month: 1, day: null })).toBe("2024-01");
		expect(toIsoDate({ year: 2024, month: null, day: 5 })).toBe("2024");
		expect(toIsoDate({ year: null, month: 1, day: 5 })).toBeUndefined();
		expect(toIsoDate(null)).toBeUndefined();
	});

	it("lists each entry once", () => {
		const [one, two] = [{ id: 1 }, { id: 2 }];
		const lists = [{ entries: [one, null] }, null, { entries: [one, two] }];
		expect(getListEntries({ lists })).toEqual([one, two]);
		expect(getListEntries(null)).toEqual([]);
	});
});

describe("login", () => {
	it("builds both kinds of login URL", () => {
		expect(getAuthorizeUrl({ clientId: 1 })).toBe(
			"https://anilist.co/api/v2/oauth/authorize?client_id=1&response_type=token",
		);
		expect(
			getAuthorizeUrl({
				clientId: 1,
				redirectUri: "https://a.b/c",
				state: "s",
			}),
		).toBe(
			"https://anilist.co/api/v2/oauth/authorize?client_id=1&response_type=code&redirect_uri=https%3A%2F%2Fa.b%2Fc&state=s",
		);
	});

	const login = {
		clientId: 1,
		clientSecret: "secret",
		redirectUri: "https://a.b/c",
		code: "code",
	};

	it("trades a code for a token", async () => {
		let sent: RequestInit | undefined;
		const { accessToken, expiresAt } = await exchangeCode({
			...login,
			fetch: async (_url, init) => {
				sent = init;
				return Response.json({ access_token: "token", expires_in: 3600 });
			},
		});
		expect(accessToken).toBe("token");
		expect(expiresAt.getTime() - Date.now()).toBeGreaterThan(3_590_000);
		expect(JSON.parse(String(sent?.body))).toEqual({
			grant_type: "authorization_code",
			client_id: "1",
			client_secret: "secret",
			redirect_uri: "https://a.b/c",
			code: "code",
		});
	});

	it("throws AuthError for a wrong secret", async () => {
		const error = await exchangeCode({
			...login,
			fetch: async () =>
				Response.json({ error: "invalid_client" }, { status: 401 }),
		}).catch((error) => error);
		expect(isAuthError(error)).toBe(true);
	});
});
