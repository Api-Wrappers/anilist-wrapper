interface Title {
	userPreferred?: string | null;
	english?: string | null;
	romaji?: string | null;
	native?: string | null;
}

/**
 * The best title AniList has: in the signed-in user's language, else English,
 * romaji or the original. Give a `language` to try that one first.
 */
export function getTitle(
	media: { title?: Title | null } | null | undefined,
	language: keyof Title = "userPreferred",
): string | undefined {
	const title = media?.title;
	return (
		title?.[language] ??
		title?.userPreferred ??
		title?.english ??
		title?.romaji ??
		title?.native ??
		undefined
	);
}

/**
 * Turns one of AniList's dates into an ISO date, as exact as AniList knows it:
 * `2024-01-31`, `2024-01`, `2024`, or `undefined` without a year.
 */
export function toIsoDate(
	date:
		| { year?: number | null; month?: number | null; day?: number | null }
		| null
		| undefined,
): string | undefined {
	if (!date?.year) return undefined;
	const parts = [String(date.year).padStart(4, "0")];
	if (date.month) {
		parts.push(String(date.month).padStart(2, "0"));
		if (date.day) parts.push(String(date.day).padStart(2, "0"));
	}
	return parts.join("-");
}

/**
 * Every entry of a user's lists, once each. AniList repeats an entry in each
 * custom list it is on.
 */
export function getListEntries<TEntry extends { id: number }>(
	collection:
		| {
				lists?: Array<{ entries?: Array<TEntry | null> | null } | null> | null;
		  }
		| null
		| undefined,
): TEntry[] {
	const entries = new Map<number, TEntry>();
	for (const list of collection?.lists ?? []) {
		for (const entry of list?.entries ?? []) {
			if (entry) entries.set(entry.id, entry);
		}
	}
	return [...entries.values()];
}
