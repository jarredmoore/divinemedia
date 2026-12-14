# Divine Media station and artist platform

December 14, 2026. Divine Media is the radio station, broadcaster and creator platform. Artists participate directly or through authorized managers, labels and representatives. Divine curates and distributes programming through its own live station, programs, artist channels, on-demand pages and podcast feeds. External DSP delivery is optional additional reach.

## Existing native workflow

**Artist or representative → Studio/native media → approved programming → Divine station / artist channel / replay / feed.**

Keep one native catalog and its ownership/access rules. Direct artist uploads and managed submissions enter the same review/curation path. An artist channel, program and operator's station are different presentation/operating roles over the existing records; programming an artist's work must not transfer its ownership. Existing intake/credits/approved-use evidence travels with the work. Native permissions handle platform access; agreed artist/representative authority determines the approved use.

This corrects the earlier emphasis on external distribution providers and building podcast feeds. AVideo already documents the main mechanisms. The implementation task is configuration, validation and bringing the relevant controls forward in Divine's frontend.

## What AVideo already provides

Upstream documentation read December 14; this table describes documented capabilities, not a claim that every paid module is installed locally.

| Need | Native feature | Operator detail |
| --- | --- | --- |
| Artist channels and managed programming | Users/channels + PlayLists | Use existing artist identities and program records; preserve source ownership. Ordinary users manage their own programs; broader management uses explicit permissions. |
| Programs, series and replay | [PlayLists](https://github.com/WWBN/AVideo/wiki/PlayLists-Plugin) and [Programs/series](https://github.com/WWBN/AVideo/wiki/Program-(Playlist)-to-series) | Programs keep ordered items; a program can appear as a series. Existing privacy still applies to members. |
| A Divine live broadcast | [Live](https://github.com/WWBN/AVideo/wiki/Live-Plugin) | Existing RTMP input/HLS output, live server and operator stream permission. Rehearse an ordinary live before scheduling it. |
| Start prerecorded material live | [Rebroadcaster](https://github.com/WWBN/AVideo/wiki/Rebroadcaster-Plugin), paid | Schedule one locally stored video or play a program live. A single-video schedule broadcasts on the scheduling user's channel. |
| Weekly programming / 24-hour schedule | [VideoPlaylistScheduler](https://github.com/WWBN/AVideo/wiki/VideoPlaylistScheduler-plugin), paid | Repeating weekly slots; requires Live, PlayLists, Rebroadcaster and Scheduler. Program owner determines the primary channel; **Rebroadcast to Users_Id** can also route scheduled episodes to the station identity. Verify intended routing with one show. |
| One continuous program | Rebroadcaster + VideoPlaylistScheduler **Play Live Loop** | Reads the MP4 program list at Start, loops it as one continuous live and requires Stop/Start after playlist changes. Native docs distinguish this from per-item connections that can have gaps. |
| Background scheduling | [Scheduler](https://github.com/WWBN/AVideo/wiki/Scheduler-Plugin) | Every-minute cron; enabled status alone is insufficient. Observe actual recurring health; Run now is not proof of recurring cron. |
| Podcasts and syndication | [Built-in feeds](https://github.com/WWBN/AVideo/wiki/Feeds-(RSS,-MRSS,-Podcast,-Roku,-Vizio)) | RSS/iTunes enclosures already exist. Scope feeds to site, channel, category or program; use the existing feed buttons/engine. MRSS, Roku and Vizio formats are also documented. |
| A program feed | `/rss?program_id=<native-id>` | Feed metadata follows the program and items follow program order. Choose a podcast-specific program rather than syndicating the whole mixed catalog by default. |
| Guide and discovery | PlayLists `showTVFeatures`, programs/series and existing Gallery/Spotlight | Bring relevant guide/program controls into Divine's frontend. The docs say rebroadcast alone does not create an EPG; do not confuse a live output with its guide. |
| Sponsorship | Existing ad tools; approved station bumpers/program items | AD_Server documents uploaded-video ads and live pre-roll, not automatic audio ads/live mid-roll. Start with approved content/programming arrangements and test the exact format. |

## Live read-only checks

On December 14, anonymous HTTP reads of the existing media origin returned:

| Native URL checked | Result |
| --- | --- |
| `https://media.divinemedia.us/rss?rowCount=2` | HTTP 200, `text/xml`, parseable RSS, two sampled items, one enclosure |
| `https://media.divinemedia.us/rss?program_id=376&rowCount=2` | HTTP 200, `text/xml`, parseable RSS, two sampled items and two enclosures; sampled order begins with the continuous album and Ready |

These are existing native outputs, not newly built feeds or submissions to podcast directories. Validate the selected show metadata, stable GUIDs, enclosure headers/access, private-record exclusion and target directory acceptance before public promotion. No MRSS conversion request, broadcast start, cron run, paid-module activation, ownership change or visibility change occurred during these checks.

The November inventory in [the existing broadcast plan](BROADCAST-MONETIZATION-PLAN.md) recorded Live/PlayLists/Scheduler active and the two paid scheduling modules absent. That inventory remains historical. Current paid installation/license and live/cron health need a read-only check before an operator changes configuration; no fresh module audit is claimed here.

## Next implementation, using the native system

1. **Station identity and program.** Identify the intended Divine broadcast account and existing program, or prepare a new reviewed station program when that setup is authorized. Record station/show names and approved source items. Do not move artist media into the station account simply to schedule it.
2. **Read current configuration.** Check Live/PlayLists/Scheduler, stream permission, recurring cron health, paid module presence/entitlement and existing feed options. Preserve queues, current programming and secrets. Do not purchase a bundle or install a replacement radio stack by default.
3. **Rehearse one show.** Normal Divine live first, then one approved native item/program through the appropriate scheduling mode. Verify output channel, sound, reconnect, start/stop, viewer access and replay behavior. Scheduler offers a post-play status setting: use **Do Not Change** when testing existing records so playout does not republish or hide them.
4. **Test radio presentation.** The documented continuous loop is MP4-based video playout. Test the desired music/cover or audio-only delivery and bandwidth on the actual installed version. Add only the smallest missing adaptation, preserving original masters and the existing player. A separate station engine requires an observed gap.
5. **Expose operator tools.** Reuse native program/calendar/feed data through the existing frontend gateway. Bring forward station status, program order/calendar, now playing, Listen Live, replay and subscribe/feed links. Permission-bound operator controls belong in Studio; public listeners see the station and its programs.
6. **Test artist participation.** One artist submits directly; one submits through an approved manager. Confirm selection/review, ownership, scheduling, correction/withdrawal and reporting. Keep existing managed-identity activation/handover work visible; broad delegation is not silently granted.
7. **Expand programming.** Approved artist hours, DJ shows, interviews, podcasts, live performances and visual programs reuse the same intake/programming foundation. Sponsor and artist arrangements remain attached to the relevant work/show rather than a provider account.

Continue the [company/platform comparison](MUSIC-STREAMING-DISTRIBUTION-AND-RADIO.md) as background research. Deezer, Spotify and external distributors are optional partners/destinations, not dependencies for Divine to operate its own service. No new third-party account or live operational change is part of this documentation correction.
