import {
	DeleteActivityDocument,
	DeleteActivityReplyDocument,
	type DeleteActivityReplySelect,
	type DeleteActivitySelect,
	DeleteThreadCommentDocument,
	type DeleteThreadCommentSelect,
	DeleteThreadDocument,
	type DeleteThreadSelect,
	GetActivitiesDocument,
	type GetActivitiesSelect,
	GetActivityDocument,
	GetActivityRepliesDocument,
	type GetActivityRepliesSelect,
	GetActivityReplyDocument,
	type GetActivityReplySelect,
	type GetActivitySelect,
	GetFollowersDocument,
	type GetFollowersSelect,
	GetFollowingDocument,
	type GetFollowingSelect,
	GetMarkdownDocument,
	type GetMarkdownSelect,
	GetNotificationsDocument,
	type GetNotificationsSelect,
	GetSiteStatisticsDocument,
	type GetSiteStatisticsSelect,
	GetThreadCommentDocument,
	type GetThreadCommentSelect,
	GetThreadCommentsDocument,
	type GetThreadCommentsSelect,
	GetThreadDocument,
	type GetThreadSelect,
	GetThreadsDocument,
	type GetThreadsSelect,
	SaveActivityReplyDocument,
	type SaveActivityReplyMutationVariables,
	type SaveActivityReplySelect,
	SaveMessageActivityDocument,
	type SaveMessageActivityMutationVariables,
	type SaveMessageActivitySelect,
	SaveTextActivityDocument,
	type SaveTextActivityMutationVariables,
	type SaveTextActivitySelect,
	SaveThreadCommentDocument,
	type SaveThreadCommentMutationVariables,
	type SaveThreadCommentSelect,
	SaveThreadDocument,
	type SaveThreadMutationVariables,
	type SaveThreadSelect,
	ToggleActivityPinDocument,
	type ToggleActivityPinSelect,
	ToggleActivitySubscriptionDocument,
	type ToggleActivitySubscriptionSelect,
	ToggleFollowDocument,
	type ToggleFollowSelect,
	ToggleLikeDocument,
	type ToggleLikeSelect,
	ToggleThreadSubscriptionDocument,
	type ToggleThreadSubscriptionSelect,
} from "../__generated__/anilist-operations";
import type { LikeableType } from "../__generated__/anilist-schema";
import type { AniListConnection } from "../client/AniListConnection";
import type { AniListMethodOptions } from "../client/config";
import { assertPositiveInt, pageVariables } from "../utils/assert";

export interface ThreadFilters {
	search?: string;
	/** Only threads this user started. */
	userId?: number;
}

export type SaveTextActivityInput = SaveTextActivityMutationVariables;
export type SaveMessageActivityInput = SaveMessageActivityMutationVariables;
export type SaveActivityReplyInput = SaveActivityReplyMutationVariables;
export type SaveThreadInput = SaveThreadMutationVariables;
export type SaveThreadCommentInput = SaveThreadCommentMutationVariables;

/** Follows, activities, notifications, the forum and site statistics. */
export class SocialService {
	constructor(private readonly client: AniListConnection) {}

	/** Gets the users a user follows. */
	getFollowing<TSelect extends GetFollowingSelect | undefined = undefined>(
		userId: number,
		page = 1,
		perPage = 25,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(userId, "userId");
		return this.client.run(
			GetFollowingDocument,
			{ userId, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets the users who follow a user. */
	getFollowers<TSelect extends GetFollowersSelect | undefined = undefined>(
		userId: number,
		page = 1,
		perPage = 25,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(userId, "userId");
		return this.client.run(
			GetFollowersDocument,
			{ userId, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Follows or unfollows a user. Needs a token. */
	toggleFollow<TSelect extends ToggleFollowSelect | undefined = undefined>(
		userId: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(userId, "userId");
		return this.client.run(ToggleFollowDocument, { userId }, options);
	}

	/**
	 * Gets the signed-in user's notifications. They stay unread unless
	 * `resetNotificationCount` is set. Needs a token.
	 */
	getNotifications<
		TSelect extends GetNotificationsSelect | undefined = undefined,
	>(
		page = 1,
		perPage = 25,
		{
			resetNotificationCount = false,
			...options
		}: AniListMethodOptions<TSelect> & {
			resetNotificationCount?: boolean;
		} = {},
	) {
		return this.client.run(
			GetNotificationsDocument,
			{ resetNotificationCount, ...pageVariables(page, perPage) },
			{
				...(options as AniListMethodOptions<TSelect>),
				// A cached answer would leave them unread.
				...(resetNotificationCount && { cache: false }),
			},
		);
	}

	/** Gets the newest activities, of one user when there is a `userId`. */
	getActivities<TSelect extends GetActivitiesSelect | undefined = undefined>(
		userId?: number,
		page = 1,
		perPage = 25,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			GetActivitiesDocument,
			{ userId, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets one activity. */
	getActivity<TSelect extends GetActivitySelect | undefined = undefined>(
		id: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(id);
		return this.client.run(GetActivityDocument, { id }, options);
	}

	/** Gets the replies to an activity. */
	getActivityReplies<
		TSelect extends GetActivityRepliesSelect | undefined = undefined,
	>(
		activityId: number,
		page = 1,
		perPage = 25,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(activityId, "activityId");
		return this.client.run(
			GetActivityRepliesDocument,
			{ activityId, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets one reply to an activity. */
	getActivityReply<
		TSelect extends GetActivityReplySelect | undefined = undefined,
	>(id: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(id);
		return this.client.run(GetActivityReplyDocument, { id }, options);
	}

	/** Posts a text activity, or changes the one with the given `id`. Needs a token. */
	saveTextActivity<
		TSelect extends SaveTextActivitySelect | undefined = undefined,
	>(input: SaveTextActivityInput, options?: AniListMethodOptions<TSelect>) {
		return this.client.run(SaveTextActivityDocument, input, options, {
			idempotent: input.id != null || undefined,
		});
	}

	/** Posts a message to a user, or changes the one with the given `id`. Needs a token. */
	saveMessageActivity<
		TSelect extends SaveMessageActivitySelect | undefined = undefined,
	>(input: SaveMessageActivityInput, options?: AniListMethodOptions<TSelect>) {
		return this.client.run(SaveMessageActivityDocument, input, options, {
			idempotent: input.id != null || undefined,
		});
	}

	/** Posts a reply to an activity, or changes the one with the given `id`. Needs a token. */
	saveActivityReply<
		TSelect extends SaveActivityReplySelect | undefined = undefined,
	>(input: SaveActivityReplyInput, options?: AniListMethodOptions<TSelect>) {
		return this.client.run(SaveActivityReplyDocument, input, options, {
			idempotent: input.id != null || undefined,
		});
	}

	/** Deletes an activity. Needs a token. */
	deleteActivity<TSelect extends DeleteActivitySelect | undefined = undefined>(
		id: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(id);
		return this.client.run(DeleteActivityDocument, { id }, options, {
			idempotent: true,
		});
	}

	/** Deletes a reply to an activity. Needs a token. */
	deleteActivityReply<
		TSelect extends DeleteActivityReplySelect | undefined = undefined,
	>(id: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(id);
		return this.client.run(DeleteActivityReplyDocument, { id }, options, {
			idempotent: true,
		});
	}

	/** Turns notifications about an activity on or off. Needs a token. */
	toggleActivitySubscription<
		TSelect extends ToggleActivitySubscriptionSelect | undefined = undefined,
	>(
		activityId: number,
		subscribe?: boolean,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(activityId, "activityId");
		return this.client.run(
			ToggleActivitySubscriptionDocument,
			{ activityId, subscribe },
			options,
			{ idempotent: subscribe !== undefined || undefined },
		);
	}

	/** Pins an activity to the signed-in user's profile, or unpins it. Needs a token. */
	toggleActivityPin<
		TSelect extends ToggleActivityPinSelect | undefined = undefined,
	>(id: number, pinned?: boolean, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(id);
		return this.client.run(ToggleActivityPinDocument, { id, pinned }, options, {
			idempotent: pinned !== undefined || undefined,
		});
	}

	/** Likes something, or takes the like back. Needs a token. */
	toggleLike<TSelect extends ToggleLikeSelect | undefined = undefined>(
		id: number,
		type: LikeableType,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(id);
		return this.client.run(ToggleLikeDocument, { id, type }, options);
	}

	/** Gets the newest forum threads that match every filter. */
	getThreads<TSelect extends GetThreadsSelect | undefined = undefined>(
		filters: ThreadFilters = {},
		page = 1,
		perPage = 25,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(
			GetThreadsDocument,
			{ ...filters, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets one forum thread. */
	getThread<TSelect extends GetThreadSelect | undefined = undefined>(
		id: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(id);
		return this.client.run(GetThreadDocument, { id }, options);
	}

	/** Gets the comments on a forum thread. */
	getThreadComments<
		TSelect extends GetThreadCommentsSelect | undefined = undefined,
	>(
		threadId: number,
		page = 1,
		perPage = 25,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(threadId, "threadId");
		return this.client.run(
			GetThreadCommentsDocument,
			{ threadId, ...pageVariables(page, perPage) },
			options,
		);
	}

	/** Gets one forum comment. AniList returns it in an array. */
	getThreadComment<
		TSelect extends GetThreadCommentSelect | undefined = undefined,
	>(id: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(id);
		return this.client.run(GetThreadCommentDocument, { id }, options);
	}

	/** Posts a forum thread, or changes the one with the given `id`. Needs a token. */
	saveThread<TSelect extends SaveThreadSelect | undefined = undefined>(
		input: SaveThreadInput,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(SaveThreadDocument, input, options, {
			idempotent: input.id != null || undefined,
		});
	}

	/** Posts a forum comment, or changes the one with the given `id`. Needs a token. */
	saveThreadComment<
		TSelect extends SaveThreadCommentSelect | undefined = undefined,
	>(input: SaveThreadCommentInput, options?: AniListMethodOptions<TSelect>) {
		return this.client.run(SaveThreadCommentDocument, input, options, {
			idempotent: input.id != null || undefined,
		});
	}

	/** Deletes a forum thread. Needs a token. */
	deleteThread<TSelect extends DeleteThreadSelect | undefined = undefined>(
		id: number,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(id);
		return this.client.run(DeleteThreadDocument, { id }, options, {
			idempotent: true,
		});
	}

	/** Deletes a forum comment. Needs a token. */
	deleteThreadComment<
		TSelect extends DeleteThreadCommentSelect | undefined = undefined,
	>(id: number, options?: AniListMethodOptions<TSelect>) {
		assertPositiveInt(id);
		return this.client.run(DeleteThreadCommentDocument, { id }, options, {
			idempotent: true,
		});
	}

	/** Turns notifications about a forum thread on or off. Needs a token. */
	toggleThreadSubscription<
		TSelect extends ToggleThreadSubscriptionSelect | undefined = undefined,
	>(
		threadId: number,
		subscribe?: boolean,
		options?: AniListMethodOptions<TSelect>,
	) {
		assertPositiveInt(threadId, "threadId");
		return this.client.run(
			ToggleThreadSubscriptionDocument,
			{ threadId, subscribe },
			options,
			{ idempotent: subscribe !== undefined || undefined },
		);
	}

	/** Gets how AniList itself has grown. */
	getSiteStatistics<
		TSelect extends GetSiteStatisticsSelect | undefined = undefined,
	>(options?: AniListMethodOptions<TSelect>) {
		return this.client.run(GetSiteStatisticsDocument, {}, options);
	}

	/** Turns AniList's markdown into HTML. */
	getMarkdown<TSelect extends GetMarkdownSelect | undefined = undefined>(
		markdown: string,
		options?: AniListMethodOptions<TSelect>,
	) {
		return this.client.run(GetMarkdownDocument, { markdown }, options);
	}
}
