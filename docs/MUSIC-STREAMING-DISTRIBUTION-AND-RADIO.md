# Music streaming, distribution, radio and podcasts

December 14, 2026. Owner direction: Divine Media is a broadcast media platform for artist music, playlists, radio, podcasts and visual programming, with distribution services for approved creator releases. This extends the existing plan; it does not replace AVideo or activate a commercial catalog feed.

## Existing work carried forward

- [Broadcast/monetization plan](BROADCAST-MONETIZATION-PLAN.md): U.S.-first live and on-demand direction, AVideo Live/PlayLists/Scheduler, native module evaluation before adding playout infrastructure, advertising and territorial requirements. Its November inventory is historical, not a new installation audit.
- [Catalog intake/readiness](STUDIO-CATALOG-READINESS.md), [royalty services](CREATOR-BUSINESS-ESSENTIALS.md) and [artist offerings](ARTIST-SERVICES-PRICING.md): one work catalog, composition/master distinction, private evidence, EPK/submission exports and proposed service packages.
- [Publishing workflow](NATIVE-PUBLISHING-WORKFLOW.md) and [audio presentation](AUDIO-PRESENTATION.md): native account/media authority, saved playlist order, permission-aware playback and lightweight audio views.
- The supplied Divine Media Drive archive contains the original **Divine Media App** vision, **AVideo and Alternative Streaming Platforms (VOD, Live & OTT)** research, chat printouts, licensing materials and an older DistroKid distribution agreement. The original vision already describes channels, programs/series and live/on-demand audio/video. Preserve that direction. Old app-store/CDN/analytics claims, subscription figures and retired Azure Media Services references are not a current capability or approved price list.
- The reviewed chat printout supports Samimah's private catalog documentation and live-show preparation. The pasted artist-development/catalog chats in this conversation remain relevant. The two shared-chat URLs returned only a generic shell during this review; there is no account-wide ChatGPT chat search here.
- The reviewed licensing agreement/questionnaire concern software/development licensing, not a blanket music catalog license. The archived DistroKid agreement is a 2021 version, not proof of an active account, signed artist mandate or current provider terms. Private documents, signatures, contact details and negotiated terms stay outside public source and pages.

## Four workflows, one catalog

| Workflow | Audience experience | What Divine needs |
| --- | --- | --- |
| Native on-demand music | Listener chooses tracks/albums/playlists on Divine Media | Approved audio files; master and composition permissions for the actual service, territories and monetization; native access; usage/reporting and payout rules |
| Scheduled radio | Everyone joins the station's current program/track position | Playout/calendar, station stream, accurate now-playing, reconnect/failover, territory controls and applicable radio licenses/reporting |
| Podcasts | Listener subscribes and receives individually published episodes | Show/episode model, stable public RSS/enclosure URLs, immutable episode GUIDs, metadata/artwork, redirects and delivery monitoring |
| Release distribution | Creator's music appears on Deezer, Spotify, Apple Music and other stores | Authorized distributor/delivery partner, reviewed metadata/masters/art, artist-ID matching, release approval, status/takedown workflow and royalty statements |

A queue or public playlist is not a synchronized radio station. A podcast episode is not automatically a music release. A link, embed, consumer subscription or artist page does not grant Divine a platform-wide streaming license. Distribution to a store does not grant Divine rights to that store's entire catalog.

## Deezer and comparable listening platforms

| Platform | Useful role | Integration boundary / decision |
| --- | --- | --- |
| **Deezer** | Artist/release destination, listening link and potentially an approved widget/API integration | Owner supplied [artist 75533](https://www.deezer.com/us/artist/75533). Deezer artist, API, developer, widget and creator-support hosts rejected this research connection with 403. Artist-ID match, current app registration/approval, playback scope and commercial terms remain unverified. Start with verified outbound links; no promises of a working API or full-song rebroadcast. |
| **Spotify** | Artist/release discovery, approved links/embeds and provider-controlled listening | [Web Playback SDK](https://developer.spotify.com/documentation/web-playback-sdk) requires an eligible Premium subscription. [Public/commercial-use guidance](https://support.spotify.com/us/article/spotify-public-commercial-use/) limits consumer Spotify to personal use. It is not the source for Divine radio. Developer app approval, quota and commercial restrictions are separate from paid listener accounts. |
| **Apple Music** | Artist/release links and user-authorized MusicKit listening | [MusicKit](https://developer.apple.com/musickit/) checks a user's active subscription for playback. Subscriber playback does not supply Divine's own catalog, server-side radio feed or independent distribution agreement. |
| **SoundCloud** | Creator discovery and authorized provider playback | Follow [API terms](https://developers.soundcloud.com/docs/api/terms-of-use), including content-owner permissions, attribution, commercial restrictions and caching/download limits. Public availability or a playable URL is not permission to copy recordings into AVideo. |
| **Other DSPs, including Amazon Music and TIDAL** | Additional release destinations | Include only when supported by the selected distributor and confirmed for the release's territories. Provider SDK/catalog ingestion is a separate review; no APIs or accounts are connected by this research. |

The Spotify developer-policy page fetched on December 14 displays an **effective date of January 7, 2027**. Treat that text as an upcoming policy, not proof it is already in force. It expressly addresses noninteractive webcasting, mixing/synchronization and commercial use. Check the applicable policy/version and approval at implementation. The recommendation above also relies on current public-commercial-use guidance, not only the future-dated page.

**Recommended first integration:** artist/release links with correctly matched provider IDs. Add provider embeds only after their terms and actual browser behavior are verified. Keep provider playback inside its supported player and label its source. Do not download provider streams, hide subscriptions/attribution or route Spotify/Deezer audio into a station encoder. User-supplied captions/visualizations for native audio do not imply permission to synchronize provider music with our lyric/visual tools.

## Release distribution options

[Spotify's provider directory](https://artists.spotify.com/providers) is a useful current distributor shortlist. It does not make Divine a distributor or provide an ingestion contract.

| Route | Model / observed cost | Fit for Divine |
| --- | --- | --- |
| **DistroKid** | Annual subscription; multi-artist capacity, identifiers and optional services depend on plan. The [landing page](https://distrokid.com/) localized to EUR during this check, so no USD plan quote is asserted. | Compare for a managed roster releasing frequently. Review artist slots, cover/sample handling, Content ID, splits, payout charges and what happens after cancellation. The archive agreement is background only. |
| **TuneCore** | [Pricing page](https://www.tunecore.com/pricing) displayed Core **$22.99/year** during this check; larger plans/services and artist capacity vary. | Compare roster administration and supported stores, release controls, publishing extras, statement export and management access. Recheck billing country, renewal and extras. |
| **CD Baby** | [Pricing](https://cdbaby.com/pricing): **$9.99 single / $14.99 album**, no annual distribution fee; page describes **9% distribution commission**. Other services and revenue types can have separate terms. | Useful comparison for occasional releases and a per-release budget. Include commission, collaborator handling and optional services in cost modeling. |
| **Direct/label delivery partner** | Negotiated agreement, delivery specifications, reporting and support; no assumed public self-service API | Consider only when the roster/volume justifies it. Ask about DDEX ERN ingestion/status and DSR or equivalent usage/sales reports; do not build DDEX delivery before a partner accepts it. |

Observed prices are December 14, 2026 snapshots, not subscriptions or approved Divine offers. Compare total cost: artist slots + release fees + commissions + social monetization/Content ID + publishing administration + payout/FX + takedown/migration support. Distribution earnings, composition royalties, neighboring rights and Divine's own service usage must remain separate ledgers.

Before moving an existing release, identify its current distributor, authorization, UPC/ISRC and store artist IDs. Prevent duplicate deliveries and unintended takedowns; preserve identifiers and continuity where the destination accepts them. Managing an artist page or possessing a master file does not establish distribution authority.

## Radio: reuse the native plan before buying infrastructure

1. **Pilot first with owned/directly authorized music and spoken programming.** Use the existing catalog and playlist controls to select approved content; they are not yet a continuous station. Obtain the actual streaming/territory/reporting permissions before the public station launch.
2. **Evaluate documented AVideo scheduling/relay modules first.** The prior plan identified Rebroadcaster and VideoPlaylistScheduler for recorded-video programming. Confirm current installation/license and test real audio-only requirements; an RTMP video relay is not automatically an efficient MP3/AAC radio stream.
3. **Compare an external radio service only for a demonstrated gap.** [Live365](https://live365.com/broadcaster/radio-broadcasting) advertises station management, Icecast-compatible input and royalty-included packages for the U.S., Canada and Mexico. Ask for the exact plan's content, listening limits, geography, reporting, ads and external-player/embed terms. This does not establish worldwide, on-demand, podcast-download or video-sync coverage. No subscription was started.
4. **Self-hosted alternative:** [AzuraCast](https://www.azuracast.com/) supplies station/AutoDJ/management capabilities; [Icecast](https://icecast.org/) is streaming-server software. These add operations, monitoring and capacity costs and do not include music licenses. Keep AVideo's media/account IDs authoritative if a separate playout service is approved; do not create a competing uploader/catalog by default.

For U.S. eligible noninteractive webcasting, [SoundExchange Licensing 101](https://www.soundexchange.com/service-provider/licensing-101/) explains the statutory sound-recording route and its limits. Interactive on-demand use needs the applicable direct recording permissions; compositions are separate. Composition performance, applicable mechanical rights, reports of use, listener/territory data, record retention and fees need a scoped implementation. Artist registration to receive royalties is different from Divine obtaining licenses as a service. No blanket station license is claimed by this document.

If Divine later needs a broad third-party commercial catalog rather than its managed artists, investigate a B2B music platform: [Tuned Global](https://www.tunedglobal.com/) advertises catalog delivery, streaming APIs and rights-management support. Request the exact recording/composition coverage, territories, minimum guarantees, reporting, DRM and commercial terms; infrastructure does not automatically include every desired music right. This is a later quote-led option, not the first pilot or a second frontend build.

## Podcasts: publish a feed, not just a playlist

Native audio already supports playback; public podcast syndication is a separate feature. Define **show → season/episode → native media ID**, with title, description, episode type/number, language, explicit flag, publication date, duration, cover/credit and approved public contact. Preserve a stable GUID per episode and a canonical show/feed URL.

[Apple's RSS requirements](https://podcasters.apple.com/support/823-podcast-requirements) specify required tags, artwork, at least one episode, unique enclosure URL/type/length and a permanent GUID, with HTTP HEAD and byte-range support. Our media range support is a useful foundation; no podcast feed or directory submission was deployed here. Private screener/session URLs cannot be public RSS enclosures. Private feeds require a separate revocable subscription design.

Clear music for the downloadable/on-demand episode, including any relevant master/composition and promotional uses. A radio license or consumer streaming account does not authorize baking commercial tracks into a podcast. Keep guest releases and sponsor permissions with the episode evidence. Treat ad insertion, analytics and dynamic delivery as later features with explicit consent/reporting requirements.

## Extend Studio without duplicating it

The following are **proposed fields**, not new database columns, active integrations or submitted registrations:

| Record | Add / distinguish |
| --- | --- |
| Artist / representation | Provider artist IDs/URLs, verification date, current distributor, manager authority reference, approval/handover status |
| Work / recording | Existing native ID, ISRC, composition reference/ISWC where assigned, version/clean-explicit, contributors/splits, master owner and evidence |
| Usage permission | Separate on-demand, noninteractive radio, podcast/download, visual synchronization and external distribution permissions; territory, term, monetization, source agreement and reviewer |
| Release / delivery | UPC, tracks/order, release date/timezone, label, language, copyright/phonographic notices, artwork/credits, DSP targets, distributor submission ID, accepted/live/error/takedown state |
| Station | Licensed output/territory, playlist/program version, now-playing history, actual airplay timestamps and reporting obligations |
| Podcast | Show/feed ID, episode GUID, enclosure/native ID, publication state, rights evidence and directory URLs |
| Reporting | Provider statement IDs, periods, currency, gross/fees/net and agreed allocations; service play events and distributor royalties tracked separately |

Keep bank/tax data, tokens, agreements and private contact details in protected systems, outside public artist pages/EPKs. A readiness check must distinguish distribution-ready, radio-cleared and podcast-cleared; one generic Ready flag cannot stand for all uses. Extend the current private catalog and native permission boundary rather than replacing it with Sanity authentication or a second media store.

## Murphy Lee links in this update

- Add the owner-supplied [IMDb identity](https://www.imdb.com/name/nm1197337/) to Murphy's page and identity schema. IMDb returned 403 to automated reading; no filmography, credits or biography was imported or claimed verified from it.
- [MN2S Murphy Lee profile](https://mn2s.com/booking-agency/talent-roster/murphy-lee/) loaded and identifies the artist. It is a booking reference, not proof of exclusive representation, current contractual authority, music rights or permission to reuse its copy/photos. No booking agent or contact was changed.
- The supplied Deezer ID is retained as a candidate reference pending a readable identity match; no Deezer player, account connection or catalog import is activated.

## First practical implementation sequence

1. Finish existing account/email/artist authorization tasks in [the current handoff](STUDIO-COMMUNICATIONS-AND-SOCIAL-SETUP.md); do not conflate provider music subscriptions with artist login.
2. Use Samimah's ten-work intake and four reviewed candidates to prove metadata, authorizations and private approvals. Inventory Murphy's current release/distributor identifiers separately; do not migrate existing releases blindly.
3. Add verified artist/release listening links, then test one explicitly authorized single on Divine's existing player. Decide approved preview/full-track use per record.
4. Prepare and submit one approved release through a selected existing distributor; track acceptance/live status and reconcile the first statement before automating bulk delivery.
5. Build one public podcast show/feed using approved spoken content; validate RSS/enclosures and submit through creator-controlled directory accounts.
6. Rehearse a station with owned/authorized programming, tested playout and reporting; select licensing/hosting only after the radio mode, territory and budget are defined.

Deliverables from this change: Murphy IMDb link and documented research/decisions. No paid account, provider OAuth, distributor submission, podcast feed, live station, copyright registration or new media-rights grant is created.
