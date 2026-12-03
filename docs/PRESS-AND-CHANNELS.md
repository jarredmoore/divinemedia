# Original editorial, St. Lunatics and Derrty Player

Feature branch: `feat/press-and-derrty-channels`. Production publication approved December 3, 2026. Planet Derrty is removed from header/sidebar navigation; its direct route and private archive permissions are preserved.

## Preview routes

- `/artists/murphy-lee#artist-press`: original editorial card.
- `/articles/murphy-lee-st-louis-sound`: reusable article layout with image viewer, story sharing and dated supporting coverage.
- `/channel/st-lunatics`: full-viewport media-wall header, links to artist/channel rooms and original stories.
- `/channel/derrty-player`: modern player presentation using five hash-matched existing private native records.

## AVideo and schema.org mapping

| Product concept | AVideo authority | Structured metadata |
| --- | --- | --- |
| Original story | Native Video `type=article`; Articles plugin supplies rich-text support | `Article`, `headline`, `author`, `publisher`, `citation`, `about`, `temporalCoverage` |
| Press photograph | Native image/thumbnail record after authorized asset intake | `ImageObject`, `caption`, `creditText` |
| Creator | Native User/channel, when provisioned | `Person` or `Organization` according to confirmed identity |
| Artist group | Native creator/channel when provisioned | `MusicGroup` |
| Ordered audio collection | Native playlist membership and media permissions | `MusicPlaylist`/`MusicRecording` after verified title/credit mapping |
| Participation | Credits reference, not ownership/access | Role-specific contributions; retain private unverified context |

`frontend/src/editorial.mjs` provides original draft copy and the reusable native field export. Run `node frontend/scripts/export-article-draft.mjs` to produce an inactive (`i`) native article body and sidecar metadata. Generated files in `docs/editorial` are intake drafts, not runtime AVideo records. The frontend sample has `nativeArticleId:null`. No parallel login, permission database, native account or runtime article is created. Native article authoring/record linkage remains a later authenticated adapter step; the existing Articles tool is not falsely marked active.

`plugin/Articles/Articles.php` and `objects/video.php` establish the existing native `article` type and rich-description behavior. Preserve native ownership, statuses, categories and tags during actual intake. Historical article context must not be promoted as a current event.

## Sources and credits

This is original Divine Media editorial. Supporting references include Forest Park Forever’s August 28, 2021 program, The St. Louis American’s August 13/30 coverage, and Nine PBS’s March 10, 2025 special. No newspaper article text or Wikipedia passage is republished. User-provided archive context records Jarred Moore’s creative-director role at Nelly Inc. as creator-provided context, without assigning photo-specific credit. Private/unconfirmed contributor records are not embedded in the public article fixture.

The supplied live press photo was verified against `STL Fest-073.jpg` in Murphy Lee’s Drive images folder; its Captured by Videll watermark is retained. The newspaper scan remains reference material, not an original Divine Media article image. No unconfirmed photographer is invented. A media-inquiry destination has not been supplied; no fake submission route is added.

## Private media and header behavior

Derrty Player ZIP: Drive file `1jeqaAT1G6ABkV3hJh6HWBt1IdhPTaxdd`. Five MP3 byte hashes match native IDs 39, 42, 61, 40 and 41. The player checks existing private playlist 372 and native per-record permissions before resolving audio. Four Eric Jordan demo/source tracks are not imported or mislabeled as Derrty artists. No private audio enters the frontend bundle. No new native playlist/channel identity is implied.

The record retains a purple D. The official Derrty logo reference is visible in the conversation but its source image file has not been materialized locally. It must not be replaced with an unrelated logo. Existing Divine Media marks remain pending that asset.

St. Lunatics requests native media-wall record 4 through the authorized video adapter, preserving native delivery gates. Muted looping video pauses when the tab is hidden or header is offscreen; it is not fetched/rendered with reduced motion or Save-Data. The existing public poster is the fallback. No master video is placed in the static frontend or hardcoded as a permanent external file URL.

This UI work does not migrate images into private Azure storage. Previously documented private image-delivery work remains outstanding.
