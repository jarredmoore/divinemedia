# Homepage Spotlight / native AVideo controls

December 6, 2026. Discover previously displayed the full public catalog. It now selects only records whose native `videos.isSuggested` flag is enabled. Watch, Listen, search, artist pages and playlists retain the catalog. Missing featured metadata does not implicitly recommend a record.

The Digital Portal exposes **Homepage & Spotlight** at `/creator/homepage` for native administrators. A **Manage Spotlight** button appears above the homepage grid for signed-in admins. Each public title offers:

- Spotlight — AVideo Featured (`isSuggested`).
- Channel featured (`isChannelSuggested`), prioritized in the native creator channel listing.

Both controls use existing native columns, not a second editorial database. Server-side native admin authorization is mandatory; strict booleans and a fixed column whitelist restrict mutations. Only active/public records can be updated. Ownership, publishing status, playback permissions, files and downloads are unchanged. Non-admin creators cannot feature themselves globally.

## Initial selection

Keep Murphy Lee's continuous album record **20**. Exclude individual album records **10–16 and 21–29**, media wall **4**, Obama PSA **5**, and the previously withdrawn Trife embed **82**. Other currently public titles retain their homepage presence through an initial native-feature selection: **3, 19, 20, 33, 35, 36, 37, 72, 73, 79, 83, 84, 85**. New uploads are not automatically featured.

The Azure change was backed up privately and verified to preserve publishing statuses, ownership and channel-feature flags. Source media and playlists were not deleted. Homepage edits refresh the frontend catalog immediately; the existing periodic refresh also remains.

This brings forward native title-level homepage and channel featuring. Native featured playlist placement (`showOnFirstPage`), site-wide homepage layout/category sections, banners and plugin-specific homepage settings need separate mapping before exposing controls; this release does not offer switches that the frontend ignores.

Validation: frontend tests/build, standalone PHP permission/column contract (`php tests/backend/homepage.php backend/frontend-api`), live native catalog flag readback, desktop/mobile Spotlight filtering and admin toggle browser checks. Frontend publication remains subject to the feature PR/release workflow.
