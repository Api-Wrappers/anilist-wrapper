import {
	AuthError,
	isGraphQLRequestError,
	NotFoundError,
} from "@api-wrappers/api-core";

/**
 * Turns the GraphQL errors an app reacts to into their own types. The original
 * error is kept as the `cause`.
 */
export function toAniListError(error: unknown): unknown {
	if (!isGraphQLRequestError(error)) return error;
	const message = error.graphqlErrors.map(({ message }) => message).join("; ");
	const { status, responseBody } = error;
	// AniList answers 400 when it can't read a token, and 401 without one. It
	// also uses 403 while the whole API is down, so that isn't about the user.
	if (status === 401 || (status === 400 && /invalid token/i.test(message))) {
		return new AuthError(message, status, responseBody, error, error);
	}
	if (status === 404) {
		return new NotFoundError(message, status, responseBody, error, error);
	}
	return error;
}
