import {
	GetUserAnimeListByUsernameDocument,
	type GetUserAnimeListByUsernameSelect,
	GetUserAnimeListDocument,
	type GetUserAnimeListSelect,
	GetUserInfoByUsernameDocument,
	type GetUserInfoByUsernameSelect,
	GetUserInfoDocument,
	type GetUserInfoSelect,
	GetUserListDocument,
	type GetUserListSelect,
	GetUserMangaListByUsernameDocument,
	type GetUserMangaListByUsernameSelect,
	GetUserMangaListDocument,
	type GetUserMangaListSelect,
	GetUserReviewsDocument,
	type GetUserReviewsSelect,
	GetUserStatisticsByUsernameDocument,
	type GetUserStatisticsByUsernameSelect,
	GetUserStatisticsDocument,
	type GetUserStatisticsSelect,
	GetViewerDocument,
	type GetViewerSelect,
	GetViewerStatisticsDocument,
	type GetViewerStatisticsSelect,
} from "../__generated__/anilist-operations";
import type { MediaListStatus } from "../__generated__/anilist-schema";
import type { AniListConnection } from "../client/AniListConnection";
import type { AniListMethodOptions } from "../client/config";
import { assertPositiveInt, pageVariables } from "../utils/assert";

/** Users, their lists and their statistics. */
export class UserService {
	constructor(private readonly client: AniListConnection) {}

	/** Gets one user. */
	getUserInfo<TSelect extends GetUserInfoSelect | undefined = undefined>(
		userId: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(userId, "userId");
		return this.client.run(GetUserInfoDocument, { id: userId }, options);
	}

	/** Gets one user by name. */
	getUserInfoByUsername<
		TSelect extends GetUserInfoByUsernameSelect | undefined = undefined,
	>(userName: string, options?: AniListMethodOptions<TSelect>) {
		return this.client.run(
			GetUserInfoByUsernameDocument,
			{ userName },
			options,
		);
	}

	/**
	 * Gets what a user is watching, or their anime with another `status`. Use
	 * `mediaList.getMediaListByUser` for every status at once.
	 */
	getUserAnimeList<
		TSelect extends GetUserAnimeListSelect | undefined = undefined,
	>(
		userId: number,
		status: MediaListStatus = "CURRENT",
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(userId, "userId");
		return this.client.run(
			GetUserAnimeListDocument,
			{ userId, status },
			options,
		);
	}

	/** Like {@link getUserAnimeList}, by the name of the user. */
	getUserAnimeListByUsername<
		TSelect extends GetUserAnimeListByUsernameSelect | undefined = undefined,
	>(
		userName: string,
		status: MediaListStatus = "CURRENT",
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			GetUserAnimeListByUsernameDocument,
			{ userName, status },
			options,
		);
	}

	/**
	 * Gets what a user is reading, or their manga with another `status`. Use
	 * `mediaList.getMediaListByUser` for every status at once.
	 */
	getUserMangaList<
		TSelect extends GetUserMangaListSelect | undefined = undefined,
	>(
		userId: number,
		status: MediaListStatus = "CURRENT",
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(userId, "userId");
		return this.client.run(
			GetUserMangaListDocument,
			{ userId, status },
			options,
		);
	}

	/** Like {@link getUserMangaList}, by the name of the user. */
	getUserMangaListByUsername<
		TSelect extends GetUserMangaListByUsernameSelect | undefined = undefined,
	>(
		userName: string,
		status: MediaListStatus = "CURRENT",
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			GetUserMangaListByUsernameDocument,
			{ userName, status },
			options,
		);
	}

	/** Gets users. */
	getUserList<TSelect extends GetUserListSelect | undefined = undefined>(
		page = 1,
		perPage = 10,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			GetUserListDocument,
			{ ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets a user's anime and manga statistics. */
	getUserStatistics<
		TSelect extends GetUserStatisticsSelect | undefined = undefined,
	>(userId: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(userId, "userId");
		return this.client.run(GetUserStatisticsDocument, { id: userId }, options);
	}

	/** Gets a user's anime and manga statistics, by name. */
	getUserStatisticsByUsername<
		TSelect extends GetUserStatisticsByUsernameSelect | undefined = undefined,
	>(userName: string, options?: AniListMethodOptions<TSelect>) {
		return this.client.run(
			GetUserStatisticsByUsernameDocument,
			{ userName },
			options,
		);
	}

	/** Gets the reviews a user wrote. */
	getReviews<TSelect extends GetUserReviewsSelect | undefined = undefined>(
		userId: number,
		page = 1,
		perPage = 10,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(userId, "userId");
		return this.client.run(
			GetUserReviewsDocument,
			{ userId, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets the signed-in user. Needs a token. */
	getViewer<TSelect extends GetViewerSelect | undefined = undefined>(
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(GetViewerDocument, {}, options);
	}

	/** Gets every anime and manga statistic of the signed-in user. Needs a token. */
	getViewerStatistics<
		TSelect extends GetViewerStatisticsSelect | undefined = undefined,
	>(options?: AniListMethodOptions<TSelect>) {
		return this.client.run(GetViewerStatisticsDocument, {}, options);
	}
}
