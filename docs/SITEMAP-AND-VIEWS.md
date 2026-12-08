# Divine Media routes and views

## Public discovery

| URL | View | Source |
| --- | --- | --- |
| `/` | Spotlight slider + collection rows or grid | Native AVideo Featured flags, public catalog only |
| `/watch` | Video collection | Public native catalog |
| `/listen` | Audio collection | Public native catalog |
| `/creators` | Managed artist/channel directory | Curated roster and native creator references |
| `/artists/:slug` | Artist presentation | Approved artist metadata and display images |
| `/channel/:slug` | Channel presentation | Managed channel metadata and permissioned native playlists |
| `/watch/:id` | Media player | Native media ID and current permission checks |
| `/privacy` | Privacy & Rights | Shared business policy |

`?view=rows` and `?view=grid` choose the collection template without changing its content or canonical URL. Browser Back/Forward restores the template. Cozy Creative and Backstage share the native Featured header selections. Slider autoplays one eligible public video muted and inline, retaining a poster when playback is blocked. Image slides drift gently side-to-side. It never starts several video decoders. Rotation pauses for focus, hover, hidden tabs, reduced motion, data saving and active media playback.

## Routed full-page workspace

The same React tools now use ordinary document scrolling, without a modal focus trap or backdrop blur. Workspace routes retain existing session checks, CSRF protection, native authorization and dirty-catalog safeguards.

- `/creator`: Digital Portal
- `/creator/catalog`: intake, readiness, EPK and submission package
- `/creator/upload`, `/creator/embed`: file upload and link intake
- `/creator/videos`: media management
- `/creator/encoding`: queue
- `/creator/live`: live tools
- `/creator/homepage`: administrator Featured selections
- `/account`, `/signup`, `/recover`, `/verify-email`: identity and access
- `/library/playlists`, `/library/favorites`, `/library/watch-later`: account collections
- `/notifications`: account notifications
- `/channels`, `/categories`, `/live`, `/shop`: existing service views

Account/creator workspaces have generic metadata and `noindex`; no account data, track inventories or private URLs are emitted into static HTML or sitemap entries. Hiding the discovery root while a workspace is open preserves draft and playback state without painting a second scrolling page.

## AVideo view mapping

Inspected installed `Gallery` and `Layout` code and Gallery view files: `BigVideo`, `mainAreaChannels`, `mainAreaCategory`, `mainAreaTags`, `mainAreaLive`, and `modeGallery`. These are native PHP components, not standalone React themes. Frontend equivalents are the Spotlight header, creator rows, grid, category browser, live view and creator directory. Featured/channel-featured remain native fields. Gallery rows/Grid are presentation choices, not a claim that the native plugin configuration was changed. More native visibility/order settings require a reviewed authenticated adapter before exposing writes.

## Metadata and sitemap

Build generates `sitemap.xml` and `robots.txt`. Listed public artists, channels, discovery pages and Privacy have canonical URLs; public presentations and generic workspace routes receive crawler-readable OG/Twitter and WebPage JSON-LD. Client navigation updates metadata too. Layout/theme query parameters are not separate sitemap entries. Unlisted Derrty Player and account workspaces are excluded.

Individual dynamic media `/watch/:id` routes continue using the existing permissioned player. They are not enumerated into the static sitemap; per-media crawler HTML still needs a public-only server resolver before claiming full per-track OG coverage. Authenticated EPK previews remain private and are not indexed.

Hosted directory URLs are normalized before the app mounts: `/creator/` and `/creator` resolve to the same workspace, as do nested tools and public discovery paths. Query parameters and fragments survive normalization. Regression checks must use the built static site with real directory redirects, not just Vite development routing.
