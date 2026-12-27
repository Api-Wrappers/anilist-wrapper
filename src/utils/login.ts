import { type ClientConfig, createClient } from "@api-wrappers/api-core";

const OAUTH_URL = "https://anilist.co/api/v2/oauth";

export interface AuthorizeUrlOptions {
	/** From https://anilist.co/settings/developer. */
	clientId: string | number;
	/**
	 * Where AniList sends the user back to, with a `code` for
	 * {@link exchangeCode}. Must match the one set for your client. Leave it out
	 * for apps without a server: AniList then puts the token itself in the URL.
	 */
	redirectUri?: string;
	/** Comes back with the user. Check it to know that you started the login. */
	state?: string;
}

/** The page where a user lets your app act for them. */
export function getAuthorizeUrl({
	clientId,
	redirectUri,
	state,
}: AuthorizeUrlOptions): string {
	const params = new URLSearchParams({
		client_id: String(clientId),
		response_type: redirectUri ? "code" : "token",
	});
	if (redirectUri) params.set("redirect_uri", redirectUri);
	if (state) params.set("state", state);
	return `${OAUTH_URL}/authorize?${params}`;
}

export interface ExchangeCodeOptions
	extends Pick<ClientConfig, "fetch" | "timeoutMs"> {
	clientId: string | number;
	/** Only use this on a server. */
	clientSecret: string;
	/** The same one as in {@link getAuthorizeUrl}. */
	redirectUri: string;
	/** From the URL AniList sent the user back to. Works once. */
	code: string;
}

export interface AniListLogin {
	accessToken: string;
	/** AniList tokens last a year and can't be refreshed. Log in again after. */
	expiresAt: Date;
}

/** Trades the code from a login for the user's token. */
export async function exchangeCode({
	clientId,
	clientSecret,
	redirectUri,
	code,
	...config
}: ExchangeCodeOptions): Promise<AniListLogin> {
	const client = createClient({ ...config, baseUrl: OAUTH_URL });
	const { access_token, expires_in } = await client.post<{
		access_token: string;
		expires_in: number;
	}>("/token", {
		grant_type: "authorization_code",
		client_id: String(clientId),
		client_secret: clientSecret,
		redirect_uri: redirectUri,
		code,
	});
	return {
		accessToken: access_token,
		expiresAt: new Date(Date.now() + expires_in * 1_000),
	};
}
