import {
	paginate as corePaginate,
	type Paginator,
} from "@api-wrappers/api-core";

/** The result of a paged method. A `select` must include `hasNextPage`. */
export interface PagedResult {
	Page: { pageInfo: { hasNextPage: boolean | null } | null } | null;
}

type ListOf<TPage> = Exclude<
	NonNullable<
		{
			[K in Exclude<keyof TPage, "pageInfo">]: Extract<
				TPage[K],
				readonly unknown[]
			>;
		}[Exclude<keyof TPage, "pageInfo">]
	>,
	null
>;

/** One item of the list on a page. */
export type PageItem<TResult extends PagedResult> = NonNullable<
	ListOf<NonNullable<TResult["Page"]>>[number]
>;

export interface PaginateOptions {
	/** First page to load. Defaults to 1. */
	page?: number;
	/** Stop after this many items. */
	maxItems?: number;
}

/**
 * Loops over every item of a paged method, loading pages as they are needed.
 *
 * @example
 * ```ts
 * const results = paginate((page) =>
 *   anilist.anime.getAnimeBySearch("Frieren", page, 50),
 * );
 * for await (const anime of results) console.log(anime.title?.userPreferred);
 * ```
 */
export function paginate<TResult extends PagedResult>(
	fetchPage: (page: number) => Promise<TResult>,
	{ page: start = 1, maxItems }: PaginateOptions = {},
): Paginator<TResult, PageItem<TResult>> {
	return corePaginate({
		start,
		maxItems,
		fetchPage,
		getItems: itemsOf,
		getNext: ({ Page }, page) => {
			const hasNextPage = Page?.pageInfo?.hasNextPage;
			if (Page && hasNextPage === undefined) {
				throw new TypeError(
					"paginate needs pageInfo: { hasNextPage: true } in select.Page.",
				);
			}
			return hasNextPage ? page + 1 : undefined;
		},
	});
}

function itemsOf<TResult extends PagedResult>({
	Page,
}: TResult): PageItem<TResult>[] {
	const list = Object.values(Page ?? {}).find(Array.isArray) as
		| Array<PageItem<TResult> | null>
		| undefined;
	return (list ?? []).filter((item) => item !== null);
}
