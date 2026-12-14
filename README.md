# Divine Media

**Watch. Listen. Create.**

Divine Media is Divine Creative Group’s platform for publishing and discovering independent video and audio—films, performances, episodes, and creator releases. This repository contains the platform’s source code, frontend development, and operational documentation.

The viewing experience uses React and Vite. AVideo manages the media catalog, creator accounts, uploads, and publishing, with Encoder handling media preparation.

## Explore the platform

| Destination | Purpose |
| --- | --- |
| [Watch](https://divinemedia.us/) | Public viewing and listening experience |
| [Media backend](https://media.divinemedia.us/) | AVideo administration and service endpoints |
| [Creator studio](https://divinemedia.us/creator/upload) | Open the upload icon on the frontend for creator tools; sign-in required |
| [Processing queue](https://divinemedia.us/creator/encoding) | Follow native Encoder jobs within the creator studio |

The previous Watch hostname redirects to `divinemedia.us`. Existing media URLs remain supported; creator sign-in and Encoder entry pages move to the new media hostname.

## How it fits together

| Component | Technology | Delivery |
| --- | --- | --- |
| Watch frontend | React 19, Vite 6, lucide-react | Netlify previews and production |
| Media platform | AVideo, PHP, Apache, MariaDB | Azure VM and Docker |
| Encoder | AVideo Encoder and FFmpeg | Azure backend |
| Source and review | GitHub branches and pull requests | This repository |

Published media stays in AVideo’s catalog. The frontend presents that catalog and plays its published media sources. Creator authentication, upload permissions, encoding, and thumbnail processing remain with the backend.

For consolidated decisions, release history, and the next feature workflow, see [Divine Media project history](DIVINE_MEDIA_PROJECT_HISTORY.md).

The studio’s **Video link** card accepts a video or channel URL. YouTube embedding remains available; enabled public sources can be previewed and imported into a private draft with metadata and thumbnail controls. Native Encoder processes imports, and the creator publishes after completion. [Compatibility, security and rollback details](docs/UNIFIED-LINK-IMPORT.md).

**Divine Media is the station and creator platform**, working directly with artists and through their representatives. Music, radio, podcasts and artist-release distribution share that service. The [music streaming/distribution plan](docs/MUSIC-STREAMING-DISTRIBUTION-AND-RADIO.md) builds on the existing broadcast and catalog research, using AVideo's existing playback, scheduling and RSS/podcast capabilities, with external distributor delivery as an optional service. See the [native station handoff](docs/DIVINE-MEDIA-STATION-IMPLEMENTATION.md).

## Development and deployment

- **Repository homepage:** `master`. This branch contains the historical backend source and this overview.
- **Active integration branch:** [`dev/divine-media-3.1`](https://github.com/jarredmoore/divinemedia/tree/dev/divine-media-3.1). Historical integration baseline; start new release fixes from the current production branch unless a task specifies otherwise.
- **Production branch:** `production/divine-media`. Changes or merges require explicit approval.
- **Feature work:** small, reversible changes on separate branches, reviewed through pull requests.

The Cozy theme’s display name and history are documented in [Cozy Creative](docs/COZY-CREATIVE-THEME.md). Existing Default/Cozy preferences remain compatible.

GitHub is the source of truth. Netlify handles frontend previews and production delivery; Azure hosts AVideo and Encoder. A merged pull request and a deployed release are separate steps—verify the deployed source and rollback reference for each service.

Existing videos and thumbnail processing must be preserved. Backend changes need a verified backup, a scoped deployment plan, and a rollback path. Keep credentials and private runtime configuration out of commits, frontend bundles, and logs.

### Run the Watch frontend locally

Use Node.js 22 and npm. The current frontend lives on the production branch, rather than the repository homepage branch.

```sh
git clone https://github.com/jarredmoore/divinemedia.git
cd divinemedia
git switch production/divine-media
cd frontend
npm install
npm run dev
```

Build and inspect the production frontend locally:

```sh
npm run build
npm run preview
```

Validate API responses, media playback, navigation, and mobile layouts in a frontend preview before production promotion.

## Current release and next session

Updated December 13, 2026. The [December 7–13 development recap](docs/DEVELOPMENT-WEEK-2026-12-07.md) records 39 merged changes, shipped outcomes, validation and unfinished setup. It continues the [Studio communications/social checkpoint](docs/STUDIO-COMMUNICATIONS-AND-SOCIAL-SETUP.md).

- Full-page Studio/account routes, consistent transparent navigation, cinematic Spotlight and saved drag-and-drop slider order.
- Original catalog/EPK views, one fullscreen media board with supplied lyrics/captions/chapters, Cinema, printing and Artwork/Vinyl/Orbit audio presentations.
- Updated artist/channel pages, DivineCreative articles/profile, native playlist/homepage synchronization and owner-only frontend profile/image editing.
- Microsoft Graph test mail received; five inactive managed artist identities and eight draft communication templates. Studio mailbox authorization, social OAuth configuration, artist handover and complete signup/reset testing remain unfinished.

Next: validate a non-admin signup/confirmation/reset round trip, verify the existing Studio mailbox, configure Google sign-in and complete its frontend return, then test one managed artist handover and Samimah's catalog. Proposed service prices, Shopify/ShippingEasy research, royalty assistance and hosted EPK products are documented plans; billing, registrations and new fulfillment services are not activated.

AVideo remains the account/media authority. Netlify frontend and Azure backend releases are separate; preserve media, private delivery and native permissions. Earlier Code Black history remains in [the consolidated history](DIVINE_MEDIA_PROJECT_HISTORY.md).

## Requirements

### Current Divine Media stack

| Area | Requirements |
| --- | --- |
| Frontend development | Node.js 22, npm, React 19, Vite 6, and a modern browser |
| Backend hosting | Linux, Docker, Apache 2.x with `mod_rewrite`, PHP with the extensions required by the deployed AVideo version, and MariaDB/MySQL-compatible databases |
| Media preparation | AVideo Encoder, FFmpeg/FFprobe, temporary working storage, and access to the media platform |
| Public delivery | HTTPS endpoints for the frontend, media platform, and Encoder |
| Operations | Persistent media/database storage, off-VM backups, restore verification, and deployment rollback references |

The November 7, 2026 backend audit verified PHP 8.5.4, MariaDB 13.0.2, and FFmpeg 8.0.1 in the deployed containers. These are observed runtime versions, not a claim that the older repository Dockerfile reproduces the current installation. Check the deployed configuration and version-specific AVideo requirements before backend work.

### Historical upstream server requirements

The original README listed these minimums. They are retained for historical reference; use the current Divine Media stack above for ongoing work.

- PHP 5.6+
- MySQL 5.0+
- Apache web server 2.x (with mod_rewrite enabled)

See the [AVideo administrator manual](https://github.com/WWBN/AVideo/wiki/Admin-manual) and [Encoder repository](https://github.com/WWBN/AVideo-Encoder) for upstream installation guidance.

## Version history

### Divine Media

| Version / milestone | Status and scope |
| --- | --- |
| **3.3 — Viewer foundation released** | Canonical domains, audio/player fixes, branded media entrance and creator workspace, plus selectable Cozy (formerly Default) and Code Black viewing themes. Production promotion was approved and completed through PR #11. Subsequent creator, player, media authorization, and theme work is recorded in later pull requests. |
| **3.1 — Development baseline, November 1, 2026** | Established `dev/divine-media-3.1` from the existing Divine Media frontend work. Upload, thumbnail display, and playback were confirmed working as the baseline for the Watch redesign. |
| **2.x — Earlier frontend foundation** | Existing Watch development on `divine-media-2`, carried forward into the 3.1 integration branch. |

Current work and implementation details:

- [Audio discovery and playback — PR #2](https://github.com/jarredmoore/divinemedia/pull/2)
- [Azure audit — PR #3](https://github.com/jarredmoore/divinemedia/pull/3)
- [Backup and recovery tooling — PR #4](https://github.com/jarredmoore/divinemedia/pull/4)
- [Branded entrance and login — PR #5](https://github.com/jarredmoore/divinemedia/pull/5)
- [Creator workspace — PR #6](https://github.com/jarredmoore/divinemedia/pull/6)
- [Canonical domains and integrated 3.3 foundation — PR #8](https://github.com/jarredmoore/divinemedia/pull/8)
- [Code Black viewing theme — PR #10](https://github.com/jarredmoore/divinemedia/pull/10)
- [Approved production release — PR #11](https://github.com/jarredmoore/divinemedia/pull/11)
- [Native feature activation and free/paid plugin audit — PR #12](https://github.com/jarredmoore/divinemedia/pull/12)

Project references on the integration branch: [Project charter](https://github.com/jarredmoore/divinemedia/blob/dev/divine-media-3.1/PROJECT.md), [experience direction](https://github.com/jarredmoore/divinemedia/blob/dev/divine-media-3.1/EXPERIENCE_DIRECTION.md), and [changelog](https://github.com/jarredmoore/divinemedia/blob/dev/divine-media-3.1/CHANGELOG.md). These documents describe their recorded baseline; the linked pull requests contain subsequent work.

### AVideo upstream history

The release notes below are preserved from the original README. These are **AVideo versions**, separate from Divine Media’s version numbers. References to an “upcoming version” describe the historical upstream roadmap.

<details>
<summary>Expand the original AVideo release notes (5.6 through 3.4.1)</summary>

# In the upcoming version (already in the code on the master branch)
- Better support for Nginx and Microsofts IIS (experimental)

# Version 5.6
- Google analytics per user

# Version 5.5
- Bugfixes & improvements
- Introduce new video-types (linkVideo and linkAudio)
- LiveLinks-Plugin

# Version 5.4
- Wavesurfer-visualisation for audio
- Add dynamic /help-page (also useful for admins)
- Embeded videos from youtube are in a native player now (allow plugins for it)
- New options in advancedcustomised-plugin (minify js, disable add + share-button, disable the above player)
- Backend-work and tons of fixes for it
- Better translations (de,es,us,tr)
- Import videos from filesystem

# Version 5.3
- User now can Verify Emails and Choose the Channel Name

# Version 5.2
- Subscribers now can choose to not be notified from new videos (Need the Notification Plugin)

# Version 5.01
- Category now can have a parent category (enables subcategories)
- Direct upload and various plugins supports audio
- Type for categories

# Version 5.0
- Allow Download and disable youtubeupload on configuration menu
- Category Description
- Category Next Video Order

# Version 4.9
- Increase SMTP fields space to be able to store largers passwords

# Version 4.8
- Add preferred videos that will randomly appear on first page

# Version 4.7
- Add Channels Browser
- Add User about field, to be used in their channels

# Version 4.6
- Improve comments system.
- like/dislike comments
- reply comments

# Version 4.5
- Set Upload permition for specific users

# Version 4.4
- Next video set-able
- Play List Sortable

# Version 4.3
In this version registered users need the AVideo administrator to grant them permission to transmit streams

# Version 4.2
In this version you can embed Youtube and Vimeo Links

# What is new on this version 4.0?
Since version 4.x+ we separate the streamer website from the encoder website, so that we can distribute the application on different servers.
- The Streamer site, is the main front end and has as main function to attend the visitors of the site, through a layout based on the youtube experience, you can host the streamer site in any common internet host can host it (Windows or Linux).
- The Encoder site, will be better than the original encoder, the new encoder will be in charge of managing a media encoding queue. You can Donwload the encoder here: https://github.com/WWBN/AVideo-Encoder. but to install it you will need ssh access to your server, usually only VPS servers give you that kind of access, that code uses commands that use the Linux shell and consume more CPU.
- I will have to install the encoder and the streamer?
No. We will be providing a public encoder, we will build the encoder in such a way that several streamers can use the same encoder. We are also providing source code for this, so you can install it internally and manage your own encoding priority.

<div align="center">
<img src="https://platform.avideo.com/website/assets/151/images/chalkboard.png">
<a href="https://github.com/WWBN/AVideo-Encoder" target="_blank">Download Encoder</a>
</div>

# Older version
If you want the old version with Streamer and Encoder together (Version 3.4.1) download it <a href="https://github.com/WWBN/AVideo/releases/tag/3.4.1">here</a>


</details>

## Upstream acknowledgments and licensing

Divine Media builds on [AVideo](https://github.com/WWBN/AVideo) and [AVideo Encoder](https://github.com/WWBN/AVideo-Encoder), developed by WWBN and the upstream community. AVideo was formerly known as YouPHPTube; legacy names remain in parts of the codebase.

AVideo is a trademark of World Wide Broadcast Network, Inc. Existing copyright, trademark, and third-party license notices remain applicable. See the repository’s [LICENSE](LICENSE) and [upstream licensing information](https://platform.avideo.com/AVideo_OpenSource).

Creator onboarding and Start the Peace review: [source mapping and workflow](docs/CREATOR-ONBOARDING.md).

December 3 creator release: [Start the Peace](https://divinemedia.us/channel/start-the-peace) and [draft creator roster](https://divinemedia.us/creator-preview). The roster is a public review presentation, not newly provisioned accounts. Gallery shares use photo-specific Divine Media page links; Sanity gallery assets remain public. The two requested video sample imports are pending and are not included in this release.

Original editorial and channel previews: [AVideo/schema.org mapping, sources and intake status](docs/PRESS-AND-CHANNELS.md).

Trife Trizzil DJ creator and MP3 intake: [native playlist, audio correction and verification](docs/TRIFE-TRIZZIL.md).

Channel artwork and creator roster updates: [CHANNEL-ARTWORK.md](docs/CHANNEL-ARTWORK.md).

Public listening-room excerpts: [PUBLIC-AUDIO-PREVIEWS.md](docs/PUBLIC-AUDIO-PREVIEWS.md).

Murphy Lee sharing-card implementation and verification: [MURPHY-SOCIAL-SHARING.md](docs/MURPHY-SOCIAL-SHARING.md).

Shared artist/channel social cards and playlist privacy: [PUBLIC-SHARING-CARDS.md](docs/PUBLIC-SHARING-CARDS.md).

Installed AVideo fields and prioritized sync map: [AVIDEO-FIELD-SYNC.md](docs/AVIDEO-FIELD-SYNC.md).

### Artist catalog workflow

Signed-in creators can open `/creator/catalog` in the Digital Portal to organize works, track credits and rights readiness, and download an EPK or selected-work submission ZIP. Native AVideo remains the media and permission source. See [Studio catalog readiness](docs/STUDIO-CATALOG-READINESS.md) for workflow, export contents and limitations.

### Artist services and free-tier proposal

The [artist services and EPK pricing proposal](docs/ARTIST-SERVICES-PRICING.md) adds a free entry tier, Creator/Studio package ideas and optional managed setup, with an EPK Builder comparison and permissively licensed template sources. Prices and quotas are draft recommendations; billing and plan enforcement are not activated.

Studio’s EPK section now offers original Artist, DJ, Film/Education and Photography views of the same catalog. Preview a view, save the choice and export the matching EPK or submission package; no Bootstrap dependency is used.

### T-Dubb-O Artist/Band pilot

- Public presentation: `/artists/t-dubb-o`, linked from the existing `tdubbo` creator roster record. Uses archive display copies and a dedicated social preview image; original PSDs and audio are not public build assets.
- DivineCreative's private Studio catalog: **T-Dubb-O**, Artist/Band view, 16 source-file track records from *The Drop that Spilled the Cup*. Two selected records demonstrate the EPK layout. Media attachment, release status, detailed credits, ownership and readiness still require review. No artist account, public audio grant or licensing clearance is inferred.
- Review at `/creator/catalog`: choose T-Dubb-O, inspect metadata, attach permissioned native media, confirm credits/rights, then export the EPK or completed submission package.

### Routed Studio and homepage templates

See [Sitemap and views](docs/SITEMAP-AND-VIEWS.md). Studio/account tools use full-page layouts and normal document scroll. Cozy Creative and Backstage use one shared Spotlight slider from native Featured selections. Discovery routes support `?view=rows` or `?view=grid`; public pages have generated sitemap entries and share metadata while private workspaces stay non-indexable.

### Shared navigation

Artist pages, public channels and playlist tools now share a logo-and-menu header. The menu card groups Explore, Create & manage, account links, installation, display controls and themes. Creator navigation uses the hamburger menu and Cozy sidebar; dedicated Back to creators controls have been removed. The existing discovery sidebar is unchanged in this pass.

The shared logo/menu header stays fixed with a transparent background in Cozy Creative, Backstage and Code Black. Cozy Creative removes sidebar marketing copy and provides a reduced-motion-aware back-to-top control after scrolling.

All three discovery themes now use the fixed transparent header. Cozy Creative displays its logo in the desktop sidebar, retaining the header logo on mobile where the sidebar is hidden. Sidebar marketing copy stays removed.

Cozy Creative now uses DCG black without the former planet backdrop. Header controls overlay hero artwork without a reserved black strip. Spotlight supports one muted public video preview at a time and slow image motion, with static fallbacks for reduced motion/data saving and blocked autoplay. All creator-directory entry points use `/creators`.

### Spotlight slider order

Open **Digital Portal → Homepage & Spotlight → Slider order** as an administrator. Drag with the handle (desktop or touch), or use Move up/Move down, then **Save slider order**. Reload saved order restores the persisted sequence. This shared presentation setting does not change native publishing, privacy, Featured selection or playlist order. New/unranked Featured titles append after ranked slides. Concurrent edits require reloading before overwriting another administrator’s saved order.

### Studio portraits and Murphy Lee videos

Nelly’s golden-mic studio hero and City Spud’s centered microphone portrait use optimized display copies and updated social images. Originals remain in the private source archive. City Spud’s car artwork stays in his gallery.

Murphy Lee’s native artist playlist (376) now includes the existing public videos **Tear the Mall Up**, **Ready — Shot by Dana Christian**, and **Murphy Lee**; **Check** was already a member and was not duplicated. Existing playlist order and the separate album playlist remain intact. The artist page surfaces the approved video selections through the existing permissioned player; inactive media are not added to the public selection.

The fixed transparent logo/hamburger header is now shared by public pages, channels, playlists, Studio, editorial and Privacy views. It has no background, border or backdrop blur; open navigation keeps its readable menu card. Content-only views reserve space for readable headings, while photo/video heroes begin behind the controls.


### Managed artist onboarding and authentication

See [login/plugin audit and vendor links](docs/AUTHENTICATION-AND-PLUGIN-AUDIT.md) for the live configuration findings, staged Lunatics accounts and setup requirements. [Creator Business Essentials](docs/CREATOR-BUSINESS-ESSENTIALS.md) maps royalty-account services and the additional catalog fields from the supplied plan. Social provider activation requires credentials and a verified frontend session return; enabled plugins alone do not establish working login.

See [Studio communications and social setup](docs/STUDIO-COMMUNICATIONS-AND-SOCIAL-SETUP.md) for the existing Studio mailbox, draft communication templates, private artist-name references and the Google-first app setup checklist.


### Media board and timed text

[Media board, timed lyrics/captions/chapters, Cinema and printing](docs/MEDIA-BOARD-AND-TIMED-TEXT.md) describes the single native-media viewer and its optional creator-supplied text tracks. Cinema is selectable from the menu. Page, artwork and record printing uses the browser print dialog; PDF pages use the built-in PDF controls.
