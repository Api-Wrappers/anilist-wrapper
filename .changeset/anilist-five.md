---
"@api-wrappers/anilist-wrapper": major
---

The same result names with and without `select`, built-in rate limiting, and errors you can tell apart. See `docs/migrating-to-v5.md` for every breaking change.

- `select` uses AniList's own names, so `Media` stays `Media`. It now takes field arguments with `$args`, and works for activities, notifications and likes with `$on`.
- Every method takes `signal`, `timeoutMs`, `deadlineMs`, `cache` and `tags`, together with `select`.
- Requests follow the limit AniList reports, and are spread out because AniList refuses bursts. Every client in the process shares the count.
- `AuthError` and `NotFoundError` replace searching error messages.
- Toggles and new posts are no longer repeated after a failed response, which could undo or double them.
- `withToken()` gives a client that acts for one user over the same connection.
- `paginate()` needs no extractor.
- New: `media.getMany()`, `mediaList.getEntry()`, `getTitle()`, `toIsoDate()`, `getListEntries()`, `getAuthorizeUrl()` and `exchangeCode()`.
- Enum values can be written as strings, such as `"PLANNING"`.
- Fixed: follow requests came back as empty notifications, and lists had no name.
- Much smaller bundles. The full client is less than a third of the size, and services can be imported one at a time.

Needs Node.js 22 or newer.
