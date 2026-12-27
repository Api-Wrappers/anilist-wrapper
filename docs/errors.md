# Errors and rate limits

| Error | When | Check with |
|---|---|---|
| `AuthError` | There is no token, or AniList doesn't accept it. Log the user in again. | `isAuthError` |
| `NotFoundError` | What you asked for doesn't exist. | `isNotFoundError` |
| `RateLimitError` | AniList is still refusing requests after the retries. `retryAfterMs` says for how long. | `isRateLimitError` |
| `TimeoutError` | `timeoutMs` or `deadlineMs` ran out. | `isTimeoutError` |
| `GraphQLRequestError` | AniList refused the request for another reason. `graphqlErrors` has the details. | `isGraphQLRequestError` |
| `ApiError` | Any other failed response. All of the above except `TimeoutError` extend it. | `isApiError` |

The message is AniList's own, and `status` is the HTTP status.

```ts
import {
  isAuthError,
  isNotFoundError,
  isRateLimitError,
} from "@api-wrappers/anilist-wrapper";

try {
  await anilist.mediaList.saveEntry({ mediaId: 1, progress: 3 });
} catch (error) {
  if (isAuthError(error)) console.log("Log in again.");
  else if (isNotFoundError(error)) console.log("No such anime.");
  else if (isRateLimitError(error)) console.log(error.retryAfterMs);
  else throw error;
}
```

Bad arguments, such as an `id` of 0 or more than 50 per page, throw a `TypeError` or `RangeError` before anything is sent.

## Rate limits

AniList allows a number of requests per minute for each IP address. It documents 90, but has long allowed 30. It also refuses bursts of requests before that limit is reached.

The client handles both: it follows the limit AniList reports, sends at most 5 requests a second, and waits when needed. Every client in the process shares that count. Servers that share an IP address can't see each other's requests, so they may still be refused at times.

Change the limit per minute for one client with `rateLimit`, or turn all of it off with `false`:

```ts
import { AniList } from "@api-wrappers/anilist-wrapper";

// Never wait longer than 5 seconds: throw a RateLimitError instead.
new AniList({ rateLimit: { maxWaitMs: 5_000 } });
new AniList({ rateLimit: false });
```

## Retries

Reads are tried 3 times after a rate limit, a server error, or a lost connection. So are changes that give the same result twice, such as `saveEntry`, `deleteEntry`, or saving something with an `id`.

Toggles and new posts are not, because the first try may have worked: a second one would undo the toggle or post twice. Only after a rate limit are they sent once more, since AniList didn't run them.

Change it with `retry`:

```ts
import { AniList } from "@api-wrappers/anilist-wrapper";

new AniList({ retry: { maxAttempts: 5, delayMs: 2_000 } });
```
