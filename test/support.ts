import {
	createMockTransport,
	jsonResponse,
	type MockHandler,
} from "@api-wrappers/api-core/testing";
import { AniList, type AniListConfig } from "../src";

type Reply = Response | MockHandler | object | null;

interface Sent {
	query: string;
	variables: Record<string, unknown>;
	authorization: string | undefined;
}

/** A client whose requests get `replies` as `data`, the last one repeating. */
export function setup(
	replies: Reply[] = [{}],
	config: Partial<AniListConfig> = {},
) {
	let answered = 0;
	const transport = createMockTransport((request) => {
		const reply = replies[Math.min(answered++, replies.length - 1)];
		if (reply instanceof Response) return reply.clone();
		if (typeof reply === "function") return (reply as MockHandler)(request);
		return jsonResponse({ data: reply });
	});
	const anilist = new AniList({
		rateLimit: false,
		retry: { delayMs: 1 },
		transport,
		...config,
	});
	const sent = (): Sent[] =>
		transport.requests.map((request) => ({
			...(request.body as Omit<Sent, "authorization">),
			authorization: request.headers.authorization,
		}));
	return {
		anilist,
		requests: transport.requests,
		sent,
		/** The last request. */
		last: () => sent().at(-1) as Sent,
	};
}

/** What AniList sends when a request fails. */
export const failure = (
	status: number,
	message: string,
	headers?: Record<string, string>,
) =>
	jsonResponse(
		{ errors: [{ message, status }], data: null },
		{ status, headers },
	);
