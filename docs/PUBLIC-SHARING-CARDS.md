# Artist, channel and playlist sharing cards

The shared build-time social metadata generator now emits crawler-readable HTML for every registered featured artist and listed managed channel, plus a generic private-playlist workspace card. The initial channel set is Start the Peace, Trife Trizzil, St. Lunatics, Planet Derrty and Derrty DJs. Murphy Lee retains his existing studio-photo card. Unlisted Derrty Player is excluded from the registry; its direct route is not promoted or newly indexed.

Each public card includes its own canonical URL, title, public description, JPEG image (1200 × 630), alt text, Open Graph and Twitter large-image metadata. Cards use existing approved public artwork/branding. No masters, private track titles, source file URLs, native playlist IDs or account information are embedded in metadata. New registered profiles can provide a socialImage; otherwise a neutral Divine Media card is used.

Current native playlist management uses `/library/playlists`, an account-gated workspace, not individual publicly shareable playlist pages. It receives generic sign-in metadata and noindex/nofollow. Channel listening rooms receive their public channel cards; no private playlist has been published or promoted to a public share page. Future individual public playlist views will need their own permission-aware URL and public presentation metadata before per-playlist cards can be emitted.

The card files are pre-rendered public JPEGs; production builds require no rendering dependency or runtime image service. The build only serializes approved public registry fields. Existing media permissions, login, playback, layout and source files are unchanged.

Validation: 65 frontend tests, Vite build, image dimensions and visual composition; actual Netlify crawler requests verify route-specific heads and HTTP 200 JPEG assets for all registered routes before publication. Existing social platforms may cache old previews until they rescrape the same URL.
