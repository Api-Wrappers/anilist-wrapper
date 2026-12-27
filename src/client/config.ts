import type {
	ApiPlugin,
	ClientConfig,
	GraphQLTransportOptions,
	HeaderRateLimitPluginOptions,
	MaybePromise,
	RetryConfig,
} from "@api-wrappers/api-core";

/** A token, or a function that returns the one to use for each request. */
export type AniListToken =
	| string
	| (() => MaybePromise<string | null | undefined>);

export interface AniListConfig
	extends Pick<
		ClientConfig,
		| "deadlineMs"
		| "defaultHeaders"
		| "fetch"
		| "logger"
		| "timeoutMs"
		| "transport"
	> {
	/** Only needed for a user's private data and for changes. */
	token?: AniListToken;
	/** Point this at your own proxy to reach AniList through it. */
	baseUrl?: string;
	/** Merged over the default of 3 attempts, 1 second apart and doubling. */
	retry?: Partial<RetryConfig>;
	/**
	 * By default every client in the process shares one limiter. It follows the
	 * limit per minute AniList reports, and sends at most 5 requests a second
	 * because AniList refuses bursts. Options given here change the limit per
	 * minute, for this client only. `false` turns the limiter off.
	 */
	rateLimit?: HeaderRateLimitPluginOptions | false;
	plugins?: ApiPlugin[];
}

/** Settings every method takes in its last argument. */
export type AniListRequestOptions = Pick<
	GraphQLTransportOptions,
	"cache" | "deadlineMs" | "headers" | "signal" | "tags" | "timeoutMs"
>;

/** Request settings, and the fields to ask for instead of the default ones. */
export interface AniListMethodOptions<TSelect> extends AniListRequestOptions {
	select?: TSelect;
}
