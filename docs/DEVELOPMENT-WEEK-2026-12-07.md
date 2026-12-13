# Development recap — December 7–13, 2026

Updated December 13, 2026. This recap covers **39 merged production-branch PRs (#81–#119)**, grouped by user-facing outcome. Dates use GitHub merge timestamps in UTC. It continues [Studio communications and social setup](STUDIO-COMMUNICATIONS-AND-SOCIAL-SETUP.md), with the additional work completed around that checkpoint.

Evidence is the merged source, focused implementation documents and recorded release/browser checks. This is a development handoff, not a new audit of Microsoft, OAuth providers, payment vendors or every live device. The latest frontend release at this checkpoint is production commit `fae872cb`, Netlify deploy `6b1ed25d93841aa96815a8c6`; its desktop/mobile public-page checks passed. This documentation update does not deploy application code.

## What moved forward

### 1. A consistent site with real routes

Studio and account tools moved out of the heavy blurred popup into full pages with normal scrolling. Discover, creators, channels, playlists and workspace tools use stable paths. Hosted trailing-slash normalization fixed menu links that incorrectly returned to the homepage, including Digital Portal.

The shared header is fixed and transparent, with logo and hamburger controls. Theme, install, account and creator tools live in the grouped menu card. Cozy keeps its logo visible in the collapsed desktop sidebar, uses DCG black instead of the space backdrop, and drops the sidebar marketing copy. Backstage and Code Black use the same header treatment. The unreliable Back to creators controls were removed; creator navigation stays in the menu/sidebar.

A public sitemap, robots rules, route metadata and structured page data were added; private workspaces remain excluded/noindex. Per-media crawler metadata remains follow-up. Link underlines were removed while keyboard focus stays visible. One concise `/privacy` destination now combines Privacy & Rights with print support and compatible old links; the separate DCG corporate deployment was not changed.

References: [sitemap and views](SITEMAP-AND-VIEWS.md), [privacy](PRIVACY-RIGHTS.md). PRs #83–84, #92–99, #102.

### 2. Cinematic Spotlight and controlled curation

Cozy Creative and Backstage use the Featured-driven header slider. Public native video previews play muted/inline, one at a time; image slides use slow side-to-side motion. Playback/motion pauses for offscreen or hidden content, active viewer/workspace use and applicable reduced-motion/data-saving preferences.

Administrators can drag-and-drop slider order or use move buttons in **Digital Portal → Homepage & Spotlight**. Saved order is shared, with conflict protection. Slider order, video Featured status and playlist order remain different settings. Check previews start at 10 seconds and Ferguson previews at 4 seconds; normal playback is unchanged.

Reference: [homepage curation](HOMEPAGE-CURATION.md). PRs #92, #96, #98, #100.

### 3. Creator, channel and artist presentation

- **Lawrence Bryant / LB Photography:** dedicated Ferguson Justified channel using the existing public AVideo video, supplied feature image, official LB logo display copy, collection references, photo viewer and sharing metadata. The white-square logo rendering bug was fixed. No duplicate movie or private original EPS was published.
- **St. Lunatics:** supplied head artwork appears in the listing and on-page download, crediting City Spud's drawing and Jarred Moore's digitization/adaptation. Historical track/release and shared-clip source cards were added without importing third-party media. The Murphy archive photo failure received a display-image fallback.
- **Kyjuan:** approved Start the Peace producer/co-founder biography, selected discography and sourced press/project references. These are site updates, not edits to Discogs itself.
- **T-Dubb-O:** Artist/Band pilot page and private 16-track catalog pilot documented; unknown rights stay under review and no public audio grants were added.
- **Nelly and City Spud:** new studio microphone hero portraits and matching social images. Nelly's official website/Derrty Entertainment/social links were brought forward. Private originals stay outside the public build.
- **Murphy Lee:** approved new native videos added to playlist 376 without duplicate uploads; Featured Releases first and Listen closer second; I'm Free artwork and supplied Discogs references; Murph or Die companion artwork; clean Murphy Lee vs Jay E announcement. Unverified year, presale URL and announcement audio were not invented. A self-hosted, licensed Kaushan Script approximation supplies reusable name branding; it is not claimed as the exact original font.
- **DivineCreative / Jarred Moore:** public creator page with native profile, social links, following, articles, catalog filters, playlists, sharing and printing. The existing Murphy Lee feature was published as native article 115; article text and source links now render as readable content.

References: [Ferguson](FERGUSON-JUSTIFIED.md), [LB Photography](lb-photography.md), [Kyjuan](KYJUAN-PROFILE.md), [artist pages](LUNATICS-ARTIST-PAGES.md), [Murphy branding](murphy-lee-brand.md), [DivineCreative](CREATOR-PROFILE-PUBLICATION.md). PRs #81–82, #85–88, #91, #101, #103–107, #114–115.

### 4. One catalog with original EPK views

The existing intake/readiness workflow gained four original views: **Artist/Band, DJ/Performer, Film/Education and Photography/Visual Art**. All render the same saved catalog; the selection carries through EPK and submission exports. Optional image credit and the photography portfolio label were added. No Bootstrap theme or new runtime library was integrated.

The established workflow remains: intake → attach editable native media → check credits, quality and master/composition/beat rights → save → select ready works → export. EPK HTML can print to PDF. The submission ZIP contains EPK, tracklist CSV, catalog JSON and instructions; it does not contain original masters, private contracts or access grants. Rights readiness is a creator declaration, separate from registration.

Samimah Houston remains the intended first rights/catalog service pilot: start with ten works and select four reviewed candidates. A finished ten-song intake or submitted registration is **not** established by the software work. T-Dubb-O supplies an additional private catalog/presentation pilot.

References: [catalog and readiness](STUDIO-CATALOG-READINESS.md), [business essentials](CREATOR-BUSINESS-ESSENTIALS.md). PRs #89–91; intake/export foundation predates this weekly window.

### 5. Authentication, managed artists and communications

AVideo's native email composition now sends through a protected Microsoft Graph transport. Tenant SMTP AUTH stays disabled. Microsoft accepted the real AVideo test message and the owner confirmed receipt. The mail-hook installer now checks source hashes, keeps backups and fixes application-readable code permissions. Recovery CAPTCHA and misleading signup-email success behavior were corrected.

Five separate, **inactive** native artist accounts exist for Murphy Lee, Nelly, Kyjuan, City Spud and Slo Down. The admin-only managed registry supports assigning the manager's own private inactive uploads to a registered artist, retaining native IDs/files. Public media transfer, artist activation, multi-manager delegation and artist handover are separate steps. Supplied name references remain private; public stage names are preserved.

Eight communication templates are saved as **drafts**, covering verification/welcome, recovery, account ready, managed invitation, processing, review request, support acknowledgment and intake receipt. They are not all automatic sends. No artist invitations or inbound auto-reply rule were enabled.

The existing `studio@divinemedia.us` directory identity was located; functioning Exchange mailbox and Send As permission remain unverified. The working consented sender was retained. All seven installed social-login plugins still require provider credentials and native-to-frontend session-return validation. Public social-profile links now work; they are separate from OAuth sign-in.

References: [communications checkpoint and checklist](STUDIO-COMMUNICATIONS-AND-SOCIAL-SETUP.md), [authentication/plugin audit and paid links](AUTHENTICATION-AND-PLUGIN-AUDIT.md). PRs #108–110. The plugin bundle was not purchased.

### 6. One lightweight media board, timed text and record printing

Native audio, video, images, PDFs and supported embeds now share a full-viewport board. Opening it pauses background media/Spotlight; closing unloads the active source and restores focus. The former duplicate audio/modal path was removed.

Studio accepts LRC, VTT and SRT for lyrics, captions and chapters. Supplied timings drive active text, optional word highlights/follow scrolling, click-to-seek and CC. No automatic transcription or lyric alignment is claimed. External iframe captions remain provider-controlled. The old read-along was run locally; the Azure/Netflix examples informed an original browser implementation without bundling their old player libraries or sample content.

**Cinema** adds the requested streaming-style dark hero and horizontal trays using existing catalogs. Printable page/record/artwork snapshots and browser Save PDF are available. PDFs retain their native viewer print controls; there is no new PDF rendering service.

Movie scripts, cue cards, stage/run-of-show notes, photographer notes and casting materials remain relevant next development use cases. General media/document viewing and printing do not establish dedicated structured editors or production workflows for each of them.

Reference: [media board, timed text and printing](MEDIA-BOARD-AND-TIMED-TEXT.md). PR #111.

### 7. Audio players and thumbnails

Audio has **Artwork, Vinyl and Orbit** looks, preserving one native audio element, playback position, captions and access controls when switching styles. Cards use a static record treatment and audio badge rather than creating a player per thumbnail.

Orbit's live-spectrum analysis is opt-in. Supported browsers capture the playing output without rerouting playback; unsupported/protected sources keep ordinary audio with a visual fallback. Motion respects visibility/reduced motion and resources close on exit. No new player/visualizer dependency was added. The separate audio-visualizer HTML directory remains an unverified source to revisit when located; it was not silently incorporated.

Reference: [audio presentation](AUDIO-PRESENTATION.md). PR #113. Real-device audio feedback is still useful.

### 8. AVideo content changes reach the frontend

Creator profiles and public playlists now re-read native saved records on focus and visible refresh, without interrupting active media. Public playlist routes use native membership/order and preserve per-item access rules. Murphy's page follows playlist **376**, and its public homepage flag was enabled as requested. Private/unlisted/inactive or inaccessible members stay excluded.

The subsequent DivineCreative repair addressed the actual image-save failure: a 20 MB source-image UI feeding a 2 MB save limit. The frontend prepares a smaller JPEG display copy; frontend and native croppers share validation/normalization. Immutable filenames avoid stale image reuse, and the delivery gate explicitly allows only the generated profile-JPEG grammar. The supplied cosmic cover was restored; original files remain intact.

The public page now has **owner-only Edit profile** for display name, biography, public social links, photo and cover upload, saved to native AVideo. Private login/account fields remain separate. A hero/media-card CSS collision, missing artwork fallbacks and long mobile URLs/titles were repaired. Sign in on `divinemedia.us` to see the owner editor.

The creator-roster preview link, direct preview and draft roster data are restricted server-side to the owner; public creator pages stay public.

References: [publishing workflow](NATIVE-PUBLISHING-WORKFLOW.md), [image operations](../ops/divinemedia/creator-profile-images.md). PRs #112, #116–119.

## Commercial work: researched, not activated

| Offering | Recorded proposal | Current boundary |
| --- | --- | --- |
| Free / Discover | $0 | Useful free EPK/profile concept; enrollment, quotas and hosted EPK product not activated |
| Creator | $19/month | Proposed catalog/media/EPK package; no recurring billing or enforced plan limits |
| Studio / Label | $79/month | Proposed up-to-five-artist package; multi-user delegation still needs implementation |
| Managed setup | From $250 once | Proposed first-ten-works/EPK/submission preparation service; scope must be agreed |
| Royalty/business services | Consultation $75/45 minutes; Essentials $149; Professional $299; Management $99/month | Separate supplied service proposals; no registrations, claims or royalty-account connections submitted |
| Merch/events/fulfillment | Shopify + native shipping first; ShippingEasy/ticketing when justified | Research and integration design only; no new subscriptions, checkout, ticket delivery or entitlements activated |

These are planning figures, not public offers or a fresh vendor-price check. The original EPK views are implemented; hosted EPK URLs, metering, recurring payments, commercial quotas, event fulfillment and artist payout accounting remain separate work. Existing Square/store links do not establish a new Shopify integration.

References: [artist services and EPK research](ARTIST-SERVICES-PRICING.md), [royalty services/fields](CREATOR-BUSINESS-ESSENTIALS.md), [Shopify, shipping and events](SHOPIFY-MERCH-EVENTS-AND-FULFILLMENT.md).

## Resume here: next work in order

| Priority | Next concrete step | Completion evidence needed |
| --- | --- | --- |
| 1 — Account mail | Walk a non-admin signup → received confirmation → verified account → reset → new-password sign-in flow | Actual inbox/link outcomes and account state; test receipt alone is insufficient |
| 2 — Studio sender | Inspect the existing Exchange recipient, restore/authorize the intended mailbox if needed, then test inbound, outbound, reply address and token renewal | Working mailbox and correct Send As/shared-send authorization before changing sender |
| 3 — Social login | Configure Google first using the existing app checklist, then the remaining six providers individually | New/existing account, denial/cancel, frontend return, linking and logout all pass |
| 4 — Managed handover | Create/verify unique controlled artist emails or aliases, define claim/invitation flow, then test one inactive identity end to end | Correct artist ownership, manager limits, verified invitation and no shared-email OAuth account collapse |
| 5 — Samimah pilot | Intake ten works, review contributor/beat/master/composition evidence and prepare four selected works | Saved catalog, actual reviewed readiness and extractable EPK/submission package; no unapproved publication |
| 6 — Player acceptance | Test audio, real captions/lyrics, PDFs/printing and mobile/casting on actual target devices | Browser/device observations, including honest unsupported-feature fallbacks |
| 7 — Product expansion | Define document-production fields and hosted EPK/reviewer needs before billing/commerce | Scoped requirements and permission/fulfillment acceptance tests; no duplicate catalog or uploader |

Communications and account access remain the primary unfinished checkpoint. The intervening viewer, branding, publishing and image fixes are completed work, not reasons to restart those features.

## Verification and release evidence

- Frontend suite reached **93 passing tests**; production builds and route-specific desktop/mobile checks passed. Counts are recorded results, not a claim that this documentation edit reran every historic suite.
- Image/profile/social PHP contracts cover raster validation, metadata stripping, actor-bound writes, public field whitelists and preservation of unrelated native options.
- Delivery policy checks reached **53 passing checks**, including generated-profile filename acceptance and malformed/private-path denial.
- Latest live DivineCreative checks covered 1440 px and 390 px, a loaded cosmic cover, all 67 loaded catalog/playlist thumbnails, social links, hidden visitor edit controls, no horizontal overflow and no JavaScript errors. Owner upload/edit behavior was separately covered by browser fixtures and native contracts; this is not a claim of a new real-user signup test.
- Native rollout used staged lint/contracts, source checks and backups. No original media, unrelated ownership or private playlist visibility was changed by the profile fixes.
- Review trail: [PR #81](https://github.com/jarredmoore/divinemedia/pull/81) through [PR #119](https://github.com/jarredmoore/divinemedia/pull/119); topic PR numbers above map each outcome to its implementation. A merge alone is not deployment evidence; use recorded releases and the final deployment reference above.
