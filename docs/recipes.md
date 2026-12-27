# Recipes

These use `anilist`, a client made with `new AniList()`. For whole scripts, see [`examples/`](../examples/README.md).

## A detail page in one request

```ts
import { getTitle, toIsoDate } from "@api-wrappers/anilist-wrapper";

const { Media } = await anilist.anime.getAnimeById(154587, {
  select: {
    Media: {
      title: { userPreferred: true, english: true, romaji: true, native: true },
      description: { $args: { asHtml: false } },
      coverImage: { extraLarge: true, color: true },
      bannerImage: true,
      genres: true,
      averageScore: true,
      startDate: { year: true, month: true, day: true },
      studios: { $args: { isMain: true }, nodes: { name: true } },
      characters: {
        $args: { sort: ["ROLE", "RELEVANCE"], perPage: 6 },
        edges: { role: true, node: { name: { full: true } } },
      },
      trailer: { id: true, site: true },
    },
  },
});

const page = {
  title: getTitle(Media, "english"),
  cover: Media?.coverImage?.extraLarge,
  studio: Media?.studios?.nodes?.[0]?.name,
  started: toIsoDate(Media?.startDate),
  trailer:
    Media?.trailer?.site === "youtube"
      ? `https://www.youtube.com/watch?v=${Media.trailer.id}`
      : undefined,
};
```

Descriptions can contain HTML such as `<br>`, even with `asHtml: false`. Clean them before you put them in a page.

## Every anime of a season

```ts
import { paginate } from "@api-wrappers/anilist-wrapper";

const winter = paginate((page) =>
  anilist.anime.getSeasonalAnime("WINTER", 2026, page, 50),
);
for await (const anime of winter) console.log(anime.title?.userPreferred);
```

## When the next episode airs

```ts
const { Media } = await anilist.anime.getAnimeById(21, {
  select: {
    Media: { nextAiringEpisode: { episode: true, airingAt: true } },
  },
});

const next = Media?.nextAiringEpisode;
if (next) console.log(next.episode, new Date(next.airingAt * 1_000));
```

`airingAt` is in seconds. It is `null` when nothing is scheduled.

## What to watch next

```ts
import { getTitle } from "@api-wrappers/anilist-wrapper";

const { Media } = await anilist.anime.getRecommendations(1);
for (const edge of Media?.recommendations?.edges ?? []) {
  console.log(getTitle(edge?.node?.mediaRecommendation), edge?.node?.rating);
}
```

## Import a user's list

Lists are public unless the user hides them. This gets every status in one request:

```ts
import { getListEntries, getTitle } from "@api-wrappers/anilist-wrapper";

const { MediaListCollection } =
  await anilist.mediaList.getMediaListByUsername("example_user", "ANIME");

const watched = getListEntries(MediaListCollection)
  .filter((entry) => entry.status === "COMPLETED")
  .map((entry) => ({ title: getTitle(entry.media), score: entry.score }));
```

## Match MyAnimeList ids

AniList stores MyAnimeList's id as `idMal`. One request takes up to 50:

```ts
const { Page } = await anilist.graphql.request<{
  Page: { media: { id: number; idMal: number }[] };
}>(
  `query ($ids: [Int]) {
    Page(perPage: 50) { media(idMal_in: $ids, type: ANIME) { id idMal } }
  }`,
  { ids: [1, 5, 52991] },
);

const byMalId = new Map(Page.media.map((media) => [media.idMal, media.id]));
```

## Update progress

```ts
const entry = await anilist.mediaList.getEntry(154587); // null when not on the list

await anilist.mediaList.saveEntry({
  mediaId: 154587,
  status: "CURRENT",
  progress: (entry?.progress ?? 0) + 1,
});
```

This needs a [token](./authentication.md). Fields you leave out keep their value.
