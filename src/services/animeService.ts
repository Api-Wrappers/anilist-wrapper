import {
	GetAnimeBrowseDocument,
	type GetAnimeBrowseSelect,
	GetAnimeByIdDocument,
	type GetAnimeByIdSelect,
	GetAnimeByTitleDocument,
	type GetAnimeByTitleSelect,
	GetAnimeCharactersDocument,
	type GetAnimeCharactersSelect,
	GetAnimeListByGenreDocument,
	type GetAnimeListByGenreSelect,
	GetAnimePopularDocument,
	type GetAnimePopularSelect,
	GetAnimeRecommendationsDocument,
	type GetAnimeRecommendationsSelect,
	GetAnimeRelationsDocument,
	type GetAnimeRelationsSelect,
	GetAnimeStaffDocument,
	type GetAnimeStaffSelect,
	GetAnimeTrendingDocument,
	type GetAnimeTrendingSelect,
	GetSeasonalAnimeDocument,
	type GetSeasonalAnimeSelect,
	SearchAnimeDocument,
	type SearchAnimeSelect,
	ToggleFavoriteAnimeDocument,
	type ToggleFavoriteAnimeSelect,
} from "../__generated__/anilist-operations";
import type {
	MediaFormat,
	MediaSeason,
	MediaStatus,
} from "../__generated__/anilist-schema";
import type { AniListConnection } from "../client/AniListConnection";
import type { AniListMethodOptions } from "../client/config";
import { assertPositiveInt, pageVariables } from "../utils/assert";

export interface BrowseAnimeFilters {
	genre?: string;
	format?: MediaFormat;
	status?: MediaStatus;
	seasonYear?: number;
}

/** Anime lookups, lists and favourites. */
export class AnimeService {
	constructor(private readonly client: AniListConnection) {}

	/** Gets one anime, with its characters, staff and studios. */
	getAnimeById<TSelect extends GetAnimeByIdSelect | undefined = undefined>(
		id: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(id);
		return this.client.run(GetAnimeByIdDocument, { id }, options);
	}

	/** Searches anime by title. */
	getAnimeBySearch<TSelect extends SearchAnimeSelect | undefined = undefined>(
		search: string,
		page = 1,
		perPage = 10,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			SearchAnimeDocument,
			{ query: search, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Searches anime by title and returns only the best match by default. */
	getAnimeByTitle<
		TSelect extends GetAnimeByTitleSelect | undefined = undefined,
	>(
		title: string,
		page = 1,
		perPage = 1,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			GetAnimeByTitleDocument,
			{ title, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets the anime that are trending now. */
	getTrendingAnime<
		TSelect extends GetAnimeTrendingSelect | undefined = undefined,
	>(page = 1, perPage = 10, options?: AniListMethodOptions<TSelect>) {
		return this.client.run(
			GetAnimeTrendingDocument,
			{ ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets the most popular anime. */
	getPopularAnime<
		TSelect extends GetAnimePopularSelect | undefined = undefined,
	>(page = 1, perPage = 10, options?: AniListMethodOptions<TSelect>) {
		return this.client.run(
			GetAnimePopularDocument,
			{ ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets the anime of a genre. */
	getAnimeListByGenre<
		TSelect extends GetAnimeListByGenreSelect | undefined = undefined,
	>(
		genre: string,
		page = 1,
		perPage = 10,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			GetAnimeListByGenreDocument,
			{ genre, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets the most popular anime that match every filter. */
	browseAnime<TSelect extends GetAnimeBrowseSelect | undefined = undefined>(
		filters: BrowseAnimeFilters = {},
		page = 1,
		perPage = 10,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			GetAnimeBrowseDocument,
			{ ...filters, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets the most popular anime of a season. */
	getSeasonalAnime<
		TSelect extends GetSeasonalAnimeSelect | undefined = undefined,
	>(
		season: MediaSeason,
		seasonYear: number,
		page = 1,
		perPage = 10,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			GetSeasonalAnimeDocument,
			{ season, seasonYear, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets what AniList users recommend to people who liked an anime. */
	getRecommendations<
		TSelect extends GetAnimeRecommendationsSelect | undefined = undefined,
	>(mediaId: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(mediaId, "mediaId");
		return this.client.run(
			GetAnimeRecommendationsDocument,
			{ id: mediaId },
			options,
		);
	}

	/** Gets the characters of an anime. */
	getCharacters<
		TSelect extends GetAnimeCharactersSelect | undefined = undefined,
	>(mediaId: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(mediaId, "mediaId");
		return this.client.run(
			GetAnimeCharactersDocument,
			{ id: mediaId },
			options,
		);
	}

	/** Gets the staff of an anime. */
	getStaff<TSelect extends GetAnimeStaffSelect | undefined = undefined>(
		mediaId: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(mediaId, "mediaId");
		return this.client.run(GetAnimeStaffDocument, { id: mediaId }, options);
	}

	/** Gets the sequels, source material and other relations of an anime. */
	getRelations<TSelect extends GetAnimeRelationsSelect | undefined = undefined>(
		mediaId: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(mediaId, "mediaId");
		return this.client.run(GetAnimeRelationsDocument, { id: mediaId }, options);
	}

	/** Adds an anime to the signed-in user's favourites, or removes it. Needs a token. */
	toggleFavourite<
		TSelect extends ToggleFavoriteAnimeSelect | undefined = undefined,
	>(animeId: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(animeId, "animeId");
		return this.client.run(ToggleFavoriteAnimeDocument, { animeId }, options);
	}

	/** Alias of {@link toggleFavourite}. Needs a token. */
	toggleFavorite<
		TSelect extends ToggleFavoriteAnimeSelect | undefined = undefined,
	>(animeId: number, options?: AniListMethodOptions<TSelect>) {
		return this.toggleFavourite(animeId, options);
	}
}
