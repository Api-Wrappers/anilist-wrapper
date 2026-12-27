# Requests

## Settings

```ts
import { AniList } from "@api-wrappers/anilist-wrapper";

const anilist = new AniList({
  token: process.env.ANILIST_TOKEN,
  timeoutMs: 10_000,
});
```

| Setting | |
|---|---|
| `token` | A token, or a function that returns one. See [Authentication](./authentication.md). |
| `timeoutMs` | Limit for one try. |
| `deadlineMs` | Limit for the whole request, with waits and retries. |
| `retry`, `rateLimit` | See [Errors and rate limits](./errors.md). |
| `baseUrl` | Your own proxy in front of AniList. |
| `defaultHeaders` | Sent with every request. |
| `plugins`, `logger`, `fetch`, `transport` | From [api-core](https://github.com/Api-Wrappers/api-core). |

Call `anilist.dispose()` when you're done with a client before the program ends.

## Options of one request

Every method takes an options object last, with `signal`, `timeoutMs`, `deadlineMs`, `headers`, `cache`, `tags`, and [`select`](./selecting-fields.md).

```ts
await anilist.anime.getAnimeById(1, { signal: AbortSignal.timeout(5_000) });
await anilist.anime.getTrendingAnime(1, 10, { timeoutMs: 5_000 });
```

## Paging

Paged methods take a page and a page size of at most 50. `paginate()` loads pages as you need them:

```ts
import { paginate } from "@api-wrappers/anilist-wrapper";

const trending = paginate((page) => anilist.anime.getTrendingAnime(page, 50), {
  maxItems: 200,
});

for await (const anime of trending) console.log(anime.id); // one at a time
const all = await trending.all(); // or as an array
for await (const { Page } of trending.pages()) console.log(Page?.media?.length);
```

If you use `select`, include `pageInfo: { hasNextPage: true }`. AniList's `total` and `lastPage` are estimates, so don't rely on them.

## Many ids

`getMany()` takes any number of ids and sends one request per 50:

```ts
const media = await anilist.media.getMany([1, 5, 30002]);
```

## Helpers

```ts
import {
  getListEntries,
  getTitle,
  toIsoDate,
} from "@api-wrappers/anilist-wrapper";

const { Media } = await anilist.anime.getAnimeById(1);
getTitle(Media); // the best title there is
getTitle(Media, "romaji"); // romaji first
toIsoDate(Media?.startDate); // "1998-04-03", or "1998-04" or "1998"

// AniList repeats an entry in each custom list it is on.
const { MediaListCollection } =
  await anilist.mediaList.getMediaListByUsername("example_user", "ANIME");
const entries = getListEntries(MediaListCollection);
```

## Enums

Write the value, or use the object with the same name:

```ts
import { MediaFormat } from "@api-wrappers/anilist-wrapper";

await anilist.anime.browseAnime({ format: "TV", status: "RELEASING" });
await anilist.anime.browseAnime({ format: MediaFormat.TvShort });
```

## Caching

AniList reads are POST requests, so tell the cache plugin to keep those. Users never share entries, and changes always go to AniList.

```ts
import { AniList, createCachePlugin } from "@api-wrappers/anilist-wrapper";

const cache = createCachePlugin({ methods: ["POST"], ttlMs: 60_000 });
const anilist = new AniList({ plugins: [cache] });

await anilist.media.getGenres({ cache: { ttlMs: 86_400_000 } });
await anilist.user.getUserInfo(1, { tags: ["user-1"] });
await cache.invalidateByTag("user-1");
```

## Your own GraphQL

```ts
import { gql } from "@api-wrappers/anilist-wrapper";

const data = await anilist.graphql.request<
  { Media: { id: number } | null },
  { idMal: number }
>(
  gql`
    query ($idMal: Int) {
      Media(idMal: $idMal, type: ANIME) {
        id
      }
    }
  `,
  { idMal: 1 },
);
```

Typed documents from GraphQL Code Generator work without the type parameters. A change (mutation) isn't repeated after a failure unless you pass `idempotent: true`.

The text of every operation in this package is in `AniListOperations`, for use with another GraphQL client: `String(AniListOperations.GetAnimeByIdDocument)`.

## Smaller bundles

`AniList` includes every service. In a browser bundle, create only the ones you use:

```ts
import {
  AniListConnection,
  StudioService,
} from "@api-wrappers/anilist-wrapper";

const connection = new AniListConnection();
const studios = new StudioService(connection);
```
