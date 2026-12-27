import {
	GetStudioByIdDocument,
	type GetStudioByIdSelect,
	SearchStudioDocument,
	type SearchStudioSelect,
	ToggleFavoriteStudioDocument,
	type ToggleFavoriteStudioSelect,
} from "../__generated__/anilist-operations";
import type { AniListConnection } from "../client/AniListConnection";
import type { AniListMethodOptions } from "../client/config";
import { assertPositiveInt, pageVariables } from "../utils/assert";

/** Studios and favourites. */
export class StudioService {
	constructor(private readonly client: AniListConnection) {}

	/** Gets one studio. */
	getStudioById<TSelect extends GetStudioByIdSelect | undefined = undefined>(
		id: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(id);
		return this.client.run(GetStudioByIdDocument, { id }, options);
	}

	/** Searches studios by name. */
	getStudioBySearch<TSelect extends SearchStudioSelect | undefined = undefined>(
		search: string,
		page = 1,
		perPage = 10,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			SearchStudioDocument,
			{ query: search, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Adds a studio to the signed-in user's favourites, or removes it. Needs a token. */
	toggleFavorite<
		TSelect extends ToggleFavoriteStudioSelect | undefined = undefined,
	>(studioId: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(studioId, "studioId");
		return this.client.run(ToggleFavoriteStudioDocument, { studioId }, options);
	}
}
