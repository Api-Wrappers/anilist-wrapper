import {
	type BaseHttpClient,
	createClient,
	type GraphQLTransportOptions,
} from "@api-wrappers/api-core";
import type { SelectedFields } from "../select/types";
import type { AniListConfig, AniListMethodOptions } from "./config";
import type { AniListDocument, TypedDocument } from "./document";
import { toAniListError } from "./errors";
import { createChangePlugin, createLimiters } from "./rateLimit";

const ANILIST_API = "https://graphql.anilist.co";

/** A GraphQL document as text, or an object that turns into it. */
export type GraphQLDocument<TData = unknown, TVariables = object> =
	| string
	| ({ toString(): string } & TypedDocument<TData, TVariables>);

export interface GraphQLOptions
	extends Omit<GraphQLTransportOptions, "cacheKey"> {
	/** Picks one when the document holds several operations. */
	operationName?: string;
}

/** The default result, or the selected fields when there is a `select`. */
export type AniListResult<TData, TRoot, TSelect> = TSelect extends object
	? SelectedFields<TRoot, TSelect>
	: TData;

/**
 * Sends requests for the services. Create one yourself to use single services
 * and leave the others out of a bundle.
 *
 * @example
 * ```ts
 * const anime = new AnimeService(new AniListConnection());
 * ```
 */
export class AniListConnection {
	// Private fields keep the token out of `console.log(client)`.
	readonly #token: AniListConfig["token"];
	readonly #core: BaseHttpClient;

	/** Takes a token, or a config object. */
	constructor(input: string | AniListConfig = {}, core?: BaseHttpClient) {
		const config = typeof input === "string" ? { token: input } : input;
		this.#token = config.token;
		this.#core = core ?? createCore(config);
	}

	/** Sends any GraphQL document. */
	async request<TData = unknown, TVariables extends object = object>(
		document: GraphQLDocument<TData, TVariables>,
		variables?: TVariables,
		options: GraphQLOptions = {},
	): Promise<TData> {
		const token =
			typeof this.#token === "function" ? await this.#token() : this.#token;
		const headers = new Headers(options.headers);
		if (token) headers.set("authorization", `Bearer ${token}`);
		try {
			return await this.#core.graphql<TData, TVariables>("", {
				...options,
				// Only changes say whether they can be repeated, and those must run.
				cache: options.idempotent === undefined ? options.cache : false,
				headers,
				query: String(document),
				variables,
			});
		} catch (error) {
			throw toAniListError(error);
		}
	}

	/** Used by the services. Sends the default document, or the selection. */
	run<TData, TVariables extends object, TRoot, TSelect>(
		document: AniListDocument<TData, TVariables, TRoot>,
		variables: TVariables,
		{ select, ...options }: AniListMethodOptions<TSelect> = {},
		{ idempotent }: Pick<GraphQLOptions, "idempotent"> = {},
	): Promise<AniListResult<TData, TRoot, TSelect>> {
		return this.request<AniListResult<TData, TRoot, TSelect>, TVariables>(
			select === undefined || select === null
				? document.toString()
				: document.select(select),
			variables,
			{ ...options, idempotent },
		);
	}

	/** Frees timers and plugin resources. */
	dispose(): Promise<void> {
		return this.#core.dispose();
	}

	/** Constructor arguments for a client that shares this connection. */
	protected argsForToken(
		token: AniListConfig["token"],
	): [AniListConfig, BaseHttpClient] {
		return [{ token }, this.#core];
	}
}

function createCore(config: AniListConfig): BaseHttpClient {
	const {
		baseUrl = ANILIST_API,
		plugins = [],
		rateLimit,
		retry,
		token: _token,
		...rest
	} = config;
	return createClient({
		...rest,
		baseUrl,
		retry: { maxAttempts: 3, delayMs: 1_000, ...retry },
		plugins: [createChangePlugin(), ...createLimiters(rateLimit), ...plugins],
	});
}
