# Migrating to 5.0

Results now always use AniList's names, settings moved to the top level, and paging lost its boilerplate. The compiler points at nearly everything below. **Check [Behaviour](#behaviour) by hand.**

5.0 needs Node.js 22 or newer.

## Selections use AniList's names

4.x renamed the key when you passed a `select`. Now it's the same with and without.

```ts
// 4.x
const { media } = await anilist.anime.getAnimeById(1, {
  select: { media: { id: true } },
});
const { page } = await anilist.anime.getTrendingAnime(1, 10, {
  select: { page: { media: { id: true } } },
});
```

```ts
const { Media } = await anilist.anime.getAnimeById(1, {
  select: { Media: { id: true } },
});
const { Page } = await anilist.anime.getTrendingAnime(1, 10, {
  select: { Page: { media: { id: true } } },
});
```

| 4.x | 5.0 |
|---|---|
| `media`, `page`, `user`, `mediaListCollection`, and most others | The same with a capital, as in `Media` |
| `favorites` | `ToggleFavourite` |
| `mediaList` of `saveEntry()` | `SaveMediaListEntry`, and the name of the operation for the other changes |
| `viewerStatistics` of `getViewerStatistics()` | `Viewer: { statistics: { ... } }` |
| `threadComments` of `getThreadComment()` | `ThreadComment` |

Calls without `select` return what they did before.

## Client settings

```ts
// 4.x
new Anilist({ token, core: { timeoutMs: 10_000, retry: { maxAttempts: 2 } } });
```

```ts
import { AniList } from "@api-wrappers/anilist-wrapper";

const token = process.env.ANILIST_TOKEN;
new AniList({ token, timeoutMs: 10_000, retry: { maxAttempts: 2 } });
```

`new Anilist("token")` still works, under both spellings.

Remove `createRateLimitPlugin()`: the client [paces itself](./errors.md#rate-limits) now.

`httpClient`, `anilist.http`, and `createClient()`, `createClientBundle()`, `createGraphQLClient()`, `createHttpClient()` and `createSdkClient()` are gone. Use `transport`, `fetch` or `plugins` to change how requests are sent, and [`AniListConnection`](./requests.md#smaller-bundles) for single services.

## Paging

`paginate()` finds the list by itself, and `collectPages()` became `.all()`.

```ts
// 4.x
const media = await collectPages(
  (page) => anilist.anime.getAnimeBySearch("Frieren", page, 50),
  (response) => ({
    pageInfo: response.Page?.pageInfo,
    items: response.Page?.media,
  }),
  { startPage: 2 },
);
```

```ts
import { paginate } from "@api-wrappers/anilist-wrapper";

const media = await paginate(
  (page) => anilist.anime.getAnimeBySearch("Frieren", page, 50),
  { page: 2 },
).all();
```

`maxPages` became `maxItems`. To count pages, loop over `.pages()`.

## Smaller changes

| 4.x | 5.0 |
|---|---|
| `requestHeaders` of `graphql.request()` | `headers` |
| `cacheKey` of `graphql.request()` | Gone, see [Caching](./requests.md#caching) |
| `AnilistOptions`, `AnilistToken`, `AnilistRequestOptions` | `AniListConfig`, `AniListToken`, `AniListRequestOptions` |
| `ThreadSearchFilters` | `ThreadFilters` |
| `SelectedMediaPage<T>` and the other `Selected...` types without a replacement | `SelectedFields<Page, T>`, with AniList's type first |
| `AniListOperations.getSdk()` | `AniList`, or `graphql.request(AniListOperations.GetGenresDocument)` |
| `assertPositiveInt()`, `normalizePerPage()` | Gone |
| TypeScript `enum`s such as `MediaListStatus` | Objects and string types. `MediaListStatus.Current` still works, and so does `"CURRENT"`. Remove casts such as `"CURRENT" as MediaListStatus` |
| Optional id in `getActivityReplies()` and `getThreadComments()` | Required. AniList refused requests without it |

## Behaviour

- **Errors have their own types.** A missing title throws `NotFoundError` and a bad token `AuthError`, with AniList's message. They were `GraphQLRequestError` or `ApiError`, and now have that error as their `cause`. Code that checks for `GraphQLRequestError` with status 404, or searches the message, should use [`isNotFoundError()` and `isAuthError()`](./errors.md).
- **Requests wait for the rate limit.** Many at once take longer, instead of failing. A `RateLimitError` is thrown at once if AniList asks for more than a minute.
- **Toggles and new posts are sent once.** Other changes, and reads, are tried 3 times, now also after server errors and lost connections.
- **Activities, notifications, and likes include `__typename`,** and follow requests no longer come back as empty notifications.
- **Lists include `name`, `status`, `isCustomList`, and `isSplitCompletedList`.**
- **The page number is checked too,** and a page size over 50 throws a `RangeError` instead of a `TypeError`.
- `countryOfOrigin` has the type `string` instead of `unknown`.
