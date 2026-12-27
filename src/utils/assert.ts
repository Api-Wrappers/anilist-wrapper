/** The most items AniList returns per page. */
export const ANILIST_MAX_PER_PAGE = 50;

export function assertPositiveInt(value: number, name = "id"): void {
	if (!Number.isInteger(value) || value <= 0) {
		throw new TypeError(`${name} must be a positive integer.`);
	}
}

/** Checks the paging arguments of a method and gives them to its operation. */
export function pageVariables(
	page: number,
	perPage: number,
): { page: number; perPage: number } {
	assertPositiveInt(page, "page");
	assertPositiveInt(perPage, "perPage");
	if (perPage > ANILIST_MAX_PER_PAGE) {
		throw new RangeError(
			`perPage can be at most ${ANILIST_MAX_PER_PAGE}, AniList's maximum.`,
		);
	}
	return { page, perPage };
}
