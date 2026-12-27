# Authentication

Public data needs no token. You need one to change anything, and for a user's private data. [Methods](./methods.md) marks each method that needs one, including every favourite toggle.

## Pass a token

```ts
import { AniList } from "@api-wrappers/anilist-wrapper";

const anilist = new AniList(process.env.ANILIST_TOKEN);
```

`token` can also be a function. It runs before every request, so it can read the latest token from wherever you keep it:

```ts
import { AniList } from "@api-wrappers/anilist-wrapper";

declare function loadToken(): Promise<string | null>;
const anilist = new AniList({ token: loadToken });
```

## Many users

On a server, create one client and act for each user with `withToken()`. It is cheap, and shares the connection and the rate limit.

```ts
const user = anilist.withToken("the user's token");
const { Viewer } = await user.user.getViewer();
```

## Log users in

Create a client in [AniList's developer settings](https://anilist.co/settings/developer), then send the user to the login page:

```ts
import { getAuthorizeUrl } from "@api-wrappers/anilist-wrapper";

const state = crypto.randomUUID(); // keep it with the user's session
const url = getAuthorizeUrl({
  clientId: 1234,
  redirectUri: "https://example.com/callback",
  state,
});
```

AniList sends them back to `redirectUri` with a `code` and your `state`. Check the `state`, then trade the code for a token **on your server**:

```ts
import { exchangeCode } from "@api-wrappers/anilist-wrapper";

const { accessToken, expiresAt } = await exchangeCode({
  clientId: 1234,
  clientSecret: process.env.ANILIST_CLIENT_SECRET ?? "",
  redirectUri: "https://example.com/callback",
  code: "the code from the URL",
});
```

Tokens last a year and can't be refreshed: send the user through the login again after `expiresAt`, or when a request throws an [`AuthError`](./errors.md).

An app without a server can leave `redirectUri` out. AniList then puts the token itself behind the `#` of the URL set for your client.

## Keep tokens safe

A token can change the user's account. Don't commit one or put one in a web page's code.
