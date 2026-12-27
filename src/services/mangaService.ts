import {
	GetMangaBrowseDocument,
	type GetMangaBrowseSelect,
	GetMangaByIdDocument,
	type GetMangaByIdSelect,
	GetMangaByTitleDocument,
	type GetMangaByTitleSelect,
	GetMangaCharactersDocument,
	type GetMangaCharactersSelect,
	GetMangaListByGenreDocument,
	type GetMangaListByGenreSelect,
	GetMangaPopularDocument,
	type GetMangaPopularSelect,
	GetMangaRecommendationsDocument,
	type GetMangaRecommendationsSelect,
	GetMangaRelationsDocument,
	type GetMangaRelationsSelect,
	GetMangaStaffDocument,
	type GetMangaStaffSelect,
	GetMangaTrendingDocument,
	type GetMangaTrendingSelect,
	SearchMangaDocument,
	type SearchMangaSelect,
	ToggleFavoriteMangaDocument,
	type ToggleFavoriteMangaSelect,
} from "../__generated__/anilist-operations";
import type { MediaFormat, MediaStatus } from "../__generated__/anilist-schema";
import type { AniListConnection } from "../client/AniListConnection";
import type { AniListMethodOptions } from "../client/config";
import { assertPositiveInt, pageVariables } from "../utils/assert";

export interface BrowseMangaFilters {
	genre?: string;
	format?: MediaFormat;
	status?: MediaStatus;
	/** The day it started, as a number such as 20240131. */
	startDate?: number;
}

/** Manga lookups, lists and favourites. */
export class MangaService {
	constructor(private readonly client: AniListConnection) {}

	/** Gets one manga. */
	getMangaById<TSelect extends GetMangaByIdSelect | undefined = undefined>(
		id: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(id);
		return this.client.run(GetMangaByIdDocument, { id }, options);
	}

	/** Searches manga by title. */
	getMangaBySearch<TSelect extends SearchMangaSelect | undefined = undefined>(
		search: string,
		page = 1,
		perPage = 10,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			SearchMangaDocument,
			{ query: search, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Searches manga by title and returns only the best match by default. */
	getMangaByTitle<
		TSelect extends GetMangaByTitleSelect | undefined = undefined,
	>(
		title: string,
		page = 1,
		perPage = 1,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			GetMangaByTitleDocument,
			{ title, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets the manga that are trending now. */
	getMangaTrending<
		TSelect extends GetMangaTrendingSelect | undefined = undefined,
	>(page = 1, perPage = 20, options?: AniListMethodOptions<TSelect>) {
		return this.client.run(
			GetMangaTrendingDocument,
			{ ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets the most popular manga. */
	getMangaPopular<
		TSelect extends GetMangaPopularSelect | undefined = undefined,
	>(page = 1, perPage = 20, options?: AniListMethodOptions<TSelect>) {
		return this.client.run(
			GetMangaPopularDocument,
			{ ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets the manga of a genre. */
	getMangaListByGenre<
		TSelect extends GetMangaListByGenreSelect | undefined = undefined,
	>(
		genre: string,
		page = 1,
		perPage = 10,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			GetMangaListByGenreDocument,
			{ genre, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets the most popular manga that match every filter. */
	browseManga<TSelect extends GetMangaBrowseSelect | undefined = undefined>(
		filters: BrowseMangaFilters = {},
		page = 1,
		perPage = 10,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			GetMangaBrowseDocument,
			{ ...filters, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets what AniList users recommend to people who liked a manga. */
	getMangaRecommendations<
		TSelect extends GetMangaRecommendationsSelect | undefined = undefined,
	>(mediaId: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(mediaId, "mediaId");
		return this.client.run(
			GetMangaRecommendationsDocument,
			{ id: mediaId },
			options,
		);
	}

	/** Gets the characters of a manga. */
	getMangaCharacters<
		TSelect extends GetMangaCharactersSelect | undefined = undefined,
	>(mediaId: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(mediaId, "mediaId");
		return this.client.run(
			GetMangaCharactersDocument,
			{ id: mediaId },
			options,
		);
	}

	/** Gets the staff of a manga. */
	getMangaStaff<TSelect extends GetMangaStaffSelect | undefined = undefined>(
		mediaId: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(mediaId, "mediaId");
		return this.client.run(GetMangaStaffDocument, { id: mediaId }, options);
	}

	/** Gets the adaptations, sequels and other relations of a manga. */
	getMangaRelations<
		TSelect extends GetMangaRelationsSelect | undefined = undefined,
	>(mediaId: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(mediaId, "mediaId");
		return this.client.run(GetMangaRelationsDocument, { id: mediaId }, options);
	}

	/** Adds a manga to the signed-in user's favourites, or removes it. Needs a token. */
	toggleFavourite<
		TSelect extends ToggleFavoriteMangaSelect | undefined = undefined,
	>(mangaId: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(mangaId, "mangaId");
		return this.client.run(ToggleFavoriteMangaDocument, { mangaId }, options);
	}

	/** Alias of {@link toggleFavourite}. Needs a token. */
	toggleFavorite<
		TSelect extends ToggleFavoriteMangaSelect | undefined = undefined,
	>(mangaId: number, options?: AniListMethodOptions<TSelect>) {
		return this.toggleFavourite(mangaId, options);
	}
}
