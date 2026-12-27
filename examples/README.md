# Examples

| Example | Shows | Token |
| --- | --- | --- |
| [basic-anime.ts](./basic-anime.ts) | Anime by id, search, trending, and genres | No |
| [airing.ts](./airing.ts) | What is airing now, and when the next episodes are | No |
| [manga-workflow.ts](./manga-workflow.ts) | Selected fields, paging, and relations | No |
| [characters-and-staff.ts](./characters-and-staff.ts) | Characters, staff, and birthdays | No |
| [raw-graphql.ts](./raw-graphql.ts) | Your own typed GraphQL | No |
| [authenticated-user.ts](./authenticated-user.ts) | The signed-in user, and what they're watching | Yes |

From this repository, build the package first:

```bash
bun install
bun run build
bun examples/basic-anime.ts
ANILIST_TOKEN="your_token" bun examples/authenticated-user.ts
```

[Authentication](../docs/authentication.md) shows how to get a token. In your own project, install `@api-wrappers/anilist-wrapper` and copy a file.

More snippets are in [Recipes](../docs/recipes.md).
