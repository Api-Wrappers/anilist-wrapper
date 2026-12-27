import {
	DeleteCustomListDocument,
	type DeleteCustomListSelect,
	DeleteMediaListEntryDocument,
	type DeleteMediaListEntrySelect,
	GetMediaListByUserByUsernameDocument,
	type GetMediaListByUserByUsernameSelect,
	GetMediaListByUserDocument,
	type GetMediaListByUserSelect,
	GetMediaListDocument,
	GetMediaListEntryDocument,
	type GetMediaListEntryQuery,
	type GetMediaListSelect,
	SaveMediaListEntryDocument,
	type SaveMediaListEntryMutationVariables,
	type SaveMediaListEntrySelect,
	UpdateMediaListEntriesDocument,
	type UpdateMediaListEntriesMutationVariables,
	type UpdateMediaListEntriesSelect,
} from "../__generated__/anilist-operations";
import type {
	MediaList,
	MediaListStatus,
	MediaType,
} from "../__generated__/anilist-schema";
import type { MediaListSelect } from "../__generated__/anilist-selects";
import type { AniListConnection } from "../client/AniListConnection";
import type { AniListMethodOptions } from "../client/config";
import type { SelectedFields } from "../select/types";
import { assertPositiveInt } from "../utils/assert";

/** Fields to save, for a title (`mediaId`) or an existing entry (`id`). */
export type SaveMediaListEntryInput = SaveMediaListEntryMutationVariables &
	({ mediaId: number } | { id: number });

export type UpdateMediaListEntriesInput = Omit<
	UpdateMediaListEntriesMutationVariables,
	"ids"
> & { ids: number[] };

type ListEntry<TSelect> = [TSelect] extends [never]
	? NonNullable<NonNullable<GetMediaListEntryQuery["Media"]>["mediaListEntry"]>
	: SelectedFields<MediaList, TSelect>;

/** Reads and changes entries on users' anime and manga lists. */
export class MediaListService {
	constructor(private readonly client: AniListConnection) {}

	/**
	 * Gets the signed-in user's entry for an anime or manga, or `null` when it
	 * isn't on their list. Needs a token.
	 */
	async getEntry<TSelect extends MediaListSelect = never>(
		mediaId: number,
		{ select, ...options }: AniListMethodOptions<TSelect> = {},
	): Promise<ListEntry<TSelect> | null> {
		assertPositiveInt(mediaId, "mediaId");
		const document = select
			? GetMediaListEntryDocument.select({ Media: { mediaListEntry: select } })
			: GetMediaListEntryDocument;
		const { Media } = await this.client.request<{
			Media: { mediaListEntry: ListEntry<TSelect> | null } | null;
		}>(String(document), { mediaId }, options);
		return Media?.mediaListEntry ?? null;
	}

	/** Gets one entry by its own id, not the id of its media. */
	getMediaList<TSelect extends GetMediaListSelect | undefined = undefined>(
		id: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(id);
		return this.client.run(GetMediaListDocument, { id }, options);
	}

	/** Gets a user's anime or manga lists, all of them unless there is a `status`. */
	getMediaListByUser<
		TSelect extends GetMediaListByUserSelect | undefined = undefined,
	>(
		userId: number,
		mediaType: MediaType,
		status?: MediaListStatus,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(userId, "userId");
		return this.client.run(
			GetMediaListByUserDocument,
			{ userId, mediaType, status },
			options,
		);
	}

	/** Gets a user's anime or manga lists, all of them unless there is a `status`. */
	getMediaListByUsername<
		TSelect extends GetMediaListByUserByUsernameSelect | undefined = undefined,
	>(
		userName: string,
		mediaType: MediaType,
		status?: MediaListStatus,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			GetMediaListByUserByUsernameDocument,
			{ userName, mediaType, status },
			options,
		);
	}

	/**
	 * Adds a title to the signed-in user's list, or changes its entry. Fields
	 * left out keep their value. Needs a token.
	 */
	saveEntry<TSelect extends SaveMediaListEntrySelect | undefined = undefined>(
		input: SaveMediaListEntryInput,
		options?: AniListMethodOptions<TSelect>,
	) {
		if (input.id == null && input.mediaId == null) {
			throw new TypeError("saveEntry needs a mediaId or an id.");
		}
		if (input.id != null) assertPositiveInt(input.id);
		if (input.mediaId != null) assertPositiveInt(input.mediaId, "mediaId");
		return this.client.run(SaveMediaListEntryDocument, input, options, {
			idempotent: true,
		});
	}

	/** Makes the same change to several entries. Needs a token. */
	updateEntries<
		TSelect extends UpdateMediaListEntriesSelect | undefined = undefined,
	>(
		input: UpdateMediaListEntriesInput,
		options?: AniListMethodOptions<TSelect>,
	) {
		if (input.ids.length === 0) {
			throw new TypeError("updateEntries needs at least one id.");
		}
		for (const id of input.ids) assertPositiveInt(id, "ids");
		return this.client.run(UpdateMediaListEntriesDocument, input, options, {
			idempotent: true,
		});
	}

	/** Deletes an entry by its own id, not the id of its media. Needs a token. */
	deleteEntry<
		TSelect extends DeleteMediaListEntrySelect | undefined = undefined,
	>(id: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(id);
		return this.client.run(DeleteMediaListEntryDocument, { id }, options, {
			idempotent: true,
		});
	}

	/** Deletes a custom list. Needs a token. */
	deleteCustomList<
		TSelect extends DeleteCustomListSelect | undefined = undefined,
	>(
		customList: string,
		type: MediaType,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			DeleteCustomListDocument,
			{ customList, type },
			options,
			{ idempotent: true },
		);
	}
}
