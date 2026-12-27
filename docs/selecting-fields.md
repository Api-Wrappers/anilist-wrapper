# Selecting fields

Each method asks for a useful set of fields by default. Pass `select` to ask for exactly what you need. The result has the same shape as `select`, and so does its type.

```ts
const { Media } = await anilist.anime.getAnimeById(1, {
  select: {
    Media: {
      id: true,
      title: { romaji: true },
      studios: { nodes: { name: true } },
    },
  },
});
```

Paged methods select a `Page`, with their list and optionally `pageInfo`:

```ts
const { Page } = await anilist.anime.getTrendingAnime(1, 10, {
  select: {
    Page: {
      pageInfo: { hasNextPage: true },
      media: { id: true, title: { userPreferred: true } },
    },
  },
});
```

`media.getMany()` and `mediaList.getEntry()` return items without a `Media` or `Page` around them, so their `select` has none either:

```ts
const anime = await anilist.media.getMany([1, 5], {
  select: { title: { romaji: true } },
});
```

## Arguments

`$args` gives a field its arguments:

```ts
const { Media } = await anilist.anime.getAnimeById(1, {
  select: {
    Media: {
      description: { $args: { asHtml: false } },
      characters: {
        $args: { sort: ["ROLE", "RELEVANCE"], perPage: 5 },
        nodes: { name: { full: true } },
      },
    },
  },
});
```

## Activities, notifications, and likes

These come in several kinds. `$on` selects fields for each one, and `__typename` tells them apart:

```ts
const { Page } = await anilist.social.getActivities(undefined, 1, 10, {
  select: {
    Page: {
      activities: {
        __typename: true,
        $on: {
          TextActivity: { text: true },
          ListActivity: { status: true, media: { id: true } },
        },
      },
    },
  },
});

for (const activity of Page?.activities ?? []) {
  if (activity?.__typename === "TextActivity") console.log(activity.text);
}
```

## Reuse a selection

Keep it in a variable with `as const satisfies`, and name its result with `SelectedMedia`:

```ts
import type { MediaSelect, SelectedMedia } from "@api-wrappers/anilist-wrapper";

const CARD = {
  id: true,
  title: { userPreferred: true },
  coverImage: { large: true },
} as const satisfies MediaSelect;

type Card = SelectedMedia<typeof CARD>;

const cards: Card[] = await anilist.media.getMany([1, 5], { select: CARD });
```

There is a select type for every AniList type, such as `CharacterSelect`. `SelectedFields<Character, typeof FIELDS>` gives the result for any of them.

Fields can't be renamed or asked for twice. Use [`graphql.request()`](./requests.md#your-own-graphql) for that.
