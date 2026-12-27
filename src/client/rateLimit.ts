import {
	type ApiPlugin,
	createHeaderRateLimitPlugin,
	createRateLimitPlugin,
	type HeaderRateLimitPluginOptions,
	isRateLimitError,
	type RateLimitPluginOptions,
	sleep,
} from "@api-wrappers/api-core";
import type { AniListConfig } from "./config";

const MINUTE_MS = 60_000;

const DEFAULT_RATE_LIMIT: HeaderRateLimitPluginOptions = {
	// AniList documents 90 a minute, but has long allowed only 30. Responses
	// report the real limit.
	initialLimit: 30,
	windowMs: MINUTE_MS,
	// AniList's minute starts when the first request arrives, not when it is sent.
	bufferMs: 1_000,
};

/**
 * AniList also refuses bursts, for up to a minute, well before the limit it
 * reports is used up: about 10 to 20 requests at the same moment.
 */
const BURST_LIMIT: RateLimitPluginOptions = {
	maxConcurrent: 5,
	intervalMs: 1_000,
	maxRequestsPerInterval: 5,
};

/** AniList counts requests per IP address, however many clients send them. */
let sharedLimiters: ApiPlugin[] | undefined;

export function createLimiters(
	options: AniListConfig["rateLimit"],
): ApiPlugin[] {
	if (options === false) return [];
	if (options) return limitersFor({ ...DEFAULT_RATE_LIMIT, ...options });
	sharedLimiters ??= limitersFor(DEFAULT_RATE_LIMIT);
	return sharedLimiters;
}

const limitersFor = (options: HeaderRateLimitPluginOptions): ApiPlugin[] => [
	createHeaderRateLimitPlugin(options),
	createRateLimitPlugin(BURST_LIMIT),
];

/**
 * Keeps changes out of the cache, and sends a rate-limited one once more after
 * the wait. AniList never ran it, so that can't apply it twice.
 */
export function createChangePlugin(): ApiPlugin {
	const resent = new WeakSet<object>();
	return {
		name: "anilist-changes",
		beforeRequest(ctx) {
			return ctx.idempotent ? undefined : { ...ctx, cache: false };
		},
		async afterResponse(ctx) {
			const { error, request } = ctx;
			if (request.idempotent || !isRateLimitError(error)) return;
			const { retryAfterMs = MINUTE_MS } = error;
			if (retryAfterMs > MINUTE_MS || resent.has(request.scope)) return;
			resent.add(request.scope);
			await sleep(retryAfterMs, request.signal);
			return { ...ctx, resend: true };
		},
	};
}
