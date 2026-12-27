import { dedupeGraphQLFragmentDefinitions } from "@api-wrappers/api-core";
import type {
	AniListConnection,
	GraphQLDocument,
	GraphQLOptions,
} from "../client/AniListConnection";

/** Sends your own GraphQL, for what the other services don't cover. */
export class GraphQLService {
	constructor(private readonly client: AniListConnection) {}

	/**
	 * Sends a document. Types come from a typed document, or from the type
	 * parameters. A change (mutation) is only repeated after a failure when
	 * `idempotent` is set.
	 *
	 * @example
	 * ```ts
	 * const { Media } = await anilist.graphql.request<{
	 *   Media: { id: number } | null;
	 * }>("query ($id: Int) { Media(id: $id) { id } }", { id: 1 });
	 * ```
	 */
	request<TData = unknown, TVariables extends object = object>(
		document: GraphQLDocument<TData, TVariables>,
		variables?: TVariables,
		options?: GraphQLOptions,
	): Promise<TData> {
		return this.client.request<TData, TVariables>(
			dedupeGraphQLFragmentDefinitions(String(document)),
			variables,
			options,
		);
	}
}
