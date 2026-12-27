<h1 align="center">@api-wrappers/anilist-wrapper</h1>

<p align="center">
  A typed AniList client for TypeScript.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@api-wrappers/anilist-wrapper"><img alt="npm version" src="https://img.shields.io/npm/v/@api-wrappers/anilist-wrapper"></a>
  <a href="https://github.com/Api-Wrappers/anilist-wrapper/blob/main/LICENSE"><img alt="license" src="https://img.shields.io/npm/l/@api-wrappers/anilist-wrapper"></a>
  <a href="https://github.com/Api-Wrappers/anilist-wrapper/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/Api-Wrappers/anilist-wrapper/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://bundlephobia.com/package/@api-wrappers/anilist-wrapper"><img alt="bundle size" src="https://img.shields.io/bundlephobia/minzip/@api-wrappers/anilist-wrapper"></a>
  <a href="https://github.com/Api-Wrappers/anilist-wrapper/stargazers"><img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/api-wrappers/anilist-wrapper"></a>
</p>

Get anime, manga, characters, staff, studios, users, lists, and the forum from [AniList](https://anilist.co), and send your own GraphQL for anything else.

- Works without a token for public data.
- `select` asks for only the fields you want, and the result's type matches.
- Stays within AniList's rate limits, and retries failed reads.
- Small bundles: only the operations you use are included.

## Install

```bash
npm install @api-wrappers/anilist-wrapper
```

Needs Node.js 22 or newer, Bun, or a browser. Ships ESM and CommonJS.

## Quick start

```ts
import { AniList, getTitle } from "@api-wrappers/anilist-wrapper";

const anilist = new AniList();

const { Media } = await anilist.anime.getAnimeById(16498);
console.log(getTitle(Media), Media?.episodes);

const { Page } = await anilist.anime.getAnimeBySearch("Frieren", 1, 5);
for (const anime of Page?.media ?? []) console.log(getTitle(anime));
```

Results have AniList's own shape, so `Media`, `Page` and the rest are the names in [AniList's docs](https://docs.anilist.co). Nearly every field can be `null`.

## Only the fields you need

```ts
const { Media } = await anilist.anime.getAnimeById(16498, {
  select: {
    Media: { title: { romaji: true }, episodes: true },
  },
});
console.log(Media?.title?.romaji);
```

See [Selecting fields](./docs/selecting-fields.md) for arguments and unions.

## Every page

```ts
import { paginate } from "@api-wrappers/anilist-wrapper";

const results = paginate((page) =>
  anilist.anime.getAnimeBySearch("Gundam", page, 50),
);
for await (const anime of results) console.log(anime.title?.userPreferred);
```

## A user's list

```ts
import { AniList } from "@api-wrappers/anilist-wrapper";

const anilist = new AniList(process.env.ANILIST_TOKEN);

const entry = await anilist.mediaList.getEntry(16498);
await anilist.mediaList.saveEntry({
  mediaId: 16498,
  status: "CURRENT",
  progress: (entry?.progress ?? 0) + 1,
});
```

A token is needed for changes and private data. [Authentication](./docs/authentication.md) shows how to get one.

## Your own GraphQL

```ts
const data = await anilist.graphql.request<{
  Media: { id: number; idMal: number | null } | null;
}>("query ($id: Int) { Media(id: $id) { id idMal } }", { id: 16498 });
console.log(data.Media?.idMal);
```

## Docs

- [Methods](./docs/methods.md): every method, and which need a token
- [Requests](./docs/requests.md): settings, paging, helpers, caching, and smaller bundles
- [Selecting fields](./docs/selecting-fields.md): exact fields, arguments, and unions
- [Recipes](./docs/recipes.md): detail pages, a season, airing times, and lists
- [Authentication](./docs/authentication.md): tokens, many users, and login
- [Errors and rate limits](./docs/errors.md)
- [Migrating to 5.0](./docs/migrating-to-v5.md), and [to 4.0](./docs/migrating-to-v4.md)
- [Examples](./examples/README.md) you can run

Using an AI coding tool? Point it at [llms.txt](./llms.txt).

## Contributing

Issues and pull requests are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT
