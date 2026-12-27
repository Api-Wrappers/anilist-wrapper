import {
	DeleteReviewDocument,
	type DeleteReviewSelect,
	GetAiringScheduleDocument,
	type GetAiringScheduleSelect,
	GetAiringSchedulesByMediaDocument,
	type GetAiringSchedulesByMediaSelect,
	GetGenresDocument,
	GetMediaByIdDocument,
	type GetMediaByIdSelect,
	GetMediaByIdsDocument,
	type GetMediaByIdsQuery,
	GetMediaListByUserByUsernameDocument,
	type GetMediaListByUserByUsernameSelect,
	GetMediaListByUserDocument,
	type GetMediaListByUserSelect,
	GetMediaReviewsDocument,
	type GetMediaReviewsSelect,
	GetMediaTagsDocument,
	type GetMediaTagsSelect,
	GetRecommendationsPageDocument,
	type GetRecommendationsPageSelect,
	RateReviewDocument,
	type RateReviewSelect,
	SaveRecommendationDocument,
	type SaveRecommendationSelect,
	SaveReviewDocument,
	type SaveReviewMutationVariables,
	type SaveReviewSelect,
} from "../__generated__/anilist-operations";
import type {
	Media,
	MediaListStatus,
	MediaType,
	RecommendationRating,
	ReviewRating,
} from "../__generated__/anilist-schema";
import type { MediaSelect } from "../__generated__/anilist-selects";
import type { AniListConnection } from "../client/AniListConnection";
import type {
	AniListMethodOptions,
	AniListRequestOptions,
} from "../client/config";
import type { SelectedFields } from "../select/types";
import {
	ANILIST_MAX_PER_PAGE,
	assertPositiveInt,
	pageVariables,
} from "../utils/assert";

export type SaveReviewInput = SaveReviewMutationVariables;

/** What {@link MediaService.getMany} finds. Always includes the `id`. */
export type ManyMedia<TSelect> = [TSelect] extends [never]
	? NonNullable<
			NonNullable<NonNullable<GetMediaByIdsQuery["Page"]>["media"]>[number]
		>
	: SelectedFields<Media, TSelect & { id: true }>;

/** Reviews, recommendations, airing times, and lookups of anime or manga. */
export class MediaService {
	constructor(private readonly client: AniListConnection) {}

	/** Gets one anime or manga. */
	getMediaById<TSelect extends GetMediaByIdSelect | undefined = undefined>(
		id: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(id);
		return this.client.run(GetMediaByIdDocument, { id }, options);
	}

	/**
	 * Gets any number of anime and manga, in the order of `ids`. Ids AniList
	 * doesn't know are left out. Sends one request per 50 ids.
	 */
	async getMany<TSelect extends MediaSelect = never>(
		ids: readonly number[],
		{ select, ...options }: AniListMethodOptions<TSelect> = {},
	): Promise<ManyMedia<TSelect>[]> {
		for (const id of ids) assertPositiveInt(id, "ids");
		type Found = ManyMedia<TSelect> & { id: number };
		const document = select
			? GetMediaByIdsDocument.select({
					Page: { media: { ...select, id: true } },
				})
			: GetMediaByIdsDocument;
		const found = new Map<number, Found>();
		const unique = [...new Set(ids)];
		for (let start = 0; start < unique.length; start += ANILIST_MAX_PER_PAGE) {
			const { Page } = await this.client.request<{
				Page: { media: Array<Found | null> | null } | null;
			}>(
				String(document),
				{
					ids: unique.slice(start, start + ANILIST_MAX_PER_PAGE),
					page: 1,
					perPage: ANILIST_MAX_PER_PAGE,
				},
				options,
			);
			for (const media of Page?.media ?? []) {
				if (media) found.set(media.id, media);
			}
		}
		return unique.flatMap((id) => found.get(id) ?? []);
	}

	/** Gets a user's anime or manga lists, all of them unless there is a `status`. */
	getMediaList<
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

	/** Gets the name of every genre. */
	getGenres(options?: AniListRequestOptions) {
		return this.client.run(GetGenresDocument, {}, options);
	}

	/** Gets every tag. */
	getMediaTags<TSelect extends GetMediaTagsSelect | undefined = undefined>(
		status?: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(GetMediaTagsDocument, { status }, options);
	}

	/** Gets when one episode airs, by the id of its schedule. */
	getAiringSchedule<
		TSelect extends GetAiringScheduleSelect | undefined = undefined,
	>(id: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(id);
		return this.client.run(GetAiringScheduleDocument, { id }, options);
	}

	/** Gets when the episodes of an anime air. */
	getAiringSchedulesByMedia<
		TSelect extends GetAiringSchedulesByMediaSelect | undefined = undefined,
	>(
		mediaId: number,
		page = 1,
		perPage = 25,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(mediaId, "mediaId");
		return this.client.run(
			GetAiringSchedulesByMediaDocument,
			{ mediaId, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets the reviews of an anime or manga. */
	getReviews<TSelect extends GetMediaReviewsSelect | undefined = undefined>(
		mediaId: number,
		page = 1,
		perPage = 10,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(mediaId, "mediaId");
		return this.client.run(
			GetMediaReviewsDocument,
			{ mediaId, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets the recommendations of an anime or manga, a page at a time. */
	getRecommendationsPage<
		TSelect extends GetRecommendationsPageSelect | undefined = undefined,
	>(
		mediaId: number,
		page = 1,
		perPage = 10,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(mediaId, "mediaId");
		return this.client.run(
			GetRecommendationsPageDocument,
			{ mediaId, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Rates how well one title fits people who liked another. Needs a token. */
	saveRecommendation<
		TSelect extends SaveRecommendationSelect | undefined = undefined,
	>(
		mediaId: number,
		mediaRecommendationId: number,
		rating: RecommendationRating,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(mediaId, "mediaId");
		assertPositiveInt(mediaRecommendationId, "mediaRecommendationId");
		return this.client.run(
			SaveRecommendationDocument,
			{ mediaId, mediaRecommendationId, rating },
			options,
			{ idempotent: true },
		);
	}

	/** Votes on a review. Needs a token. */
	rateReview<TSelect extends RateReviewSelect | undefined = undefined>(
		reviewId: number,
		rating: ReviewRating,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(reviewId, "reviewId");
		return this.client.run(RateReviewDocument, { reviewId, rating }, options, {
			idempotent: true,
		});
	}

	/** Creates a review, or changes the one with the given `id`. Needs a token. */
	saveReview<TSelect extends SaveReviewSelect | undefined = undefined>(
		input: SaveReviewInput,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(SaveReviewDocument, input, options, {
			idempotent: input.id != null || undefined,
		});
	}

	/** Deletes a review. Needs a token. */
	deleteReview<TSelect extends DeleteReviewSelect | undefined = undefined>(
		id: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(id);
		return this.client.run(DeleteReviewDocument, { id }, options, {
			idempotent: true,
		});
	}
}
