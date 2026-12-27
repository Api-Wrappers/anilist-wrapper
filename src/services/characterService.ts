import {
	CharactersBirthdayTodayDocument,
	type CharactersBirthdayTodaySelect,
	GetCharacterByIdDocument,
	type GetCharacterByIdSelect,
	ToggleFavoriteCharacterDocument,
	type ToggleFavoriteCharacterSelect,
} from "../__generated__/anilist-operations";
import type { AniListConnection } from "../client/AniListConnection";
import type { AniListMethodOptions } from "../client/config";
import { assertPositiveInt, pageVariables } from "../utils/assert";

/** Characters and favourites. */
export class CharacterService {
	constructor(private readonly client: AniListConnection) {}

	/** Gets one character, with the media they appear in. */
	getCharacterById<
		TSelect extends GetCharacterByIdSelect | undefined = undefined,
	>(id: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(id);
		return this.client.run(GetCharacterByIdDocument, { id }, options);
	}

	/** Gets the characters whose birthday is today. */
	getCharactersBirthdayToday<
		TSelect extends CharactersBirthdayTodaySelect | undefined = undefined,
	>(page = 1, perPage = 25, options?: AniListMethodOptions<TSelect>) {
		return this.client.run(
			CharactersBirthdayTodayDocument,
			{ ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Adds a character to the signed-in user's favourites, or removes them. Needs a token. */
	toggleFavoriteCharacter<
		TSelect extends ToggleFavoriteCharacterSelect | undefined = undefined,
	>(characterId: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(characterId, "characterId");
		return this.client.run(
			ToggleFavoriteCharacterDocument,
			{ charID: characterId },
			options,
		);
	}
}
