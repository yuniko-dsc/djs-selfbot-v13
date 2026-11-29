# Changelog

## Unreleased

### Fixed

- **SpotifyRPC** — `toJSON()` now keeps `id` (`spotify:1` by default) and `name: "Spotify"`, serializes `details_url` / `state_url`, omits `application_id`, forces `party.id` to `spotify:<userId>`, and drops non-wire asset URL fields (`large_url` / `small_url`).
- **RichPresenceAssets.parseImage** — no longer throws during serialization; invalid images are omitted. Nested `mp:external` proxy chains are detected and stripped (re-register via `getExternal`).
- **RichPresence.getExternal** — in-memory cache (default 6 h, `externalAssetCacheLifetime`), in-flight deduplication, one retry on HTTP 429, normalized `mp:` paths in results.
- **ClientPresence.set** — gateway payload uses `toJSON()` of caller-provided activities in order; cache is updated after send. Fixed `since` parsing. `_parse` no longer mutates caller activity objects. Added `set(presence, { keepCustomStatus: false })`.
- **ClientPresence._parse** — custom status normalization uses copies only.
- **GuildJoinRequest** — `form_responses: null` is treated as an empty array.

### Added

- **RichPresence.resolveImage(client, applicationId, urlOrAsset)** — async helper to obtain stable `mp:external/...` paths for external URLs.
- **RichPresenceAssets.isNestedExternalProxy(image)** — detects nested media-proxy assets that must be re-registered.
- **ClientOptions.warnDuplicateActivities** — optional warning when multiple activities share the same `application_id`.
- **ClientOptions.externalAssetCacheLifetime** — TTL for `getExternal` cache (default 6 hours).
- Activity constructors (**RichPresence**, **SpotifyRPC**) ignore unknown option keys so internal fields are not stored or serialized.
- Documented that **`createdTimestamp`** / gateway `created_at` may affect profile activity ordering.

### Notes (presence behaviour)

- Discord shows at most one activity per `application_id` and one native Spotify LISTENING activity.
- Profile display order may not match the array order sent in OP3; setting per-activity `createdTimestamp` (`created_at` on the wire) can influence ordering.

### Changed

- Verification script: `node scripts/verify-presence-fixes.js`