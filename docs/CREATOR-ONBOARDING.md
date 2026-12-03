# Creator onboarding and Start the Peace

Reviewed December 3, 2026. Production publication approved by the user on December 3, 2026. The public roster remains a draft review presentation, not provisioned accounts.

## Verified sources

- [Divine Media Drive root](https://drive.google.com/drive/folders/19m6kaa-hEkbx039BJfKNiL9ObaGQvlFw): Creators, Channels, Docs, Images, Fonts and source artwork.
- Creators has 17 immediate folders, including one unnamed candidate. Channels has 33 immediate folders. These are 50 folder entries, not 50 independently verified clients or accounts.
- [Kyjuan creator folder](https://drive.google.com/drive/folders/1U0zJq4gNeuNQ3I619YnNVhpSLl_17gOn) contains the [Start the Peace source](https://drive.google.com/drive/folders/1hUpDA6bo7raO8xJl45T2KJcvMtrxDkXu). User referred to this as the Qwan folder.
- [New Start the Peace channel folder](https://drive.google.com/drive/folders/1z_JGEBeWgeS7qYjiZkujspCVy-Em3ySs) contains one image. Preserve both folder IDs; do not move or duplicate source assets automatically.
- Start-the-Peace-Master.md identifies `jarredmoore/start-the-peace-cms` as the website code source and Sanity project `uorhvs2f`, dataset `production`, as its published content source. Repository schema and live published gallery were read to verify this.

## Model

| Concept | Reference and responsibility |
| --- | --- |
| Creator / client | One person or organization identity with a stable external client ID when available. A client relationship does not itself grant a login. |
| Channel | Public presentation associated with that creator or organization. A true AVideo channel requires its own native User, per AVIDEO-CREATOR-CHANNEL-MODEL.md. |
| Project | Film, album, campaign, event, production or other work; can have several credited creators. Keep client/project IDs and source folder IDs rather than matching only names. |
| Content | Native AVideo media/playlist IDs for playback and permissions; Sanity document/asset IDs for website copy and imagery. |
| Category | Content classification. Keep identity, credits, access groups and project membership separate. |

Initial proposed relationship: Kyjuan → Start the Peace initiative/channel → film/soundtrack, Six School Challenge, community programs and merchandise. This is a presentation/reference relationship, not proof of legal ownership or delegated access.

Suggested roster groupings: Recording artists & musicians; Film & television; Production professionals & crews; Labels & collectives; Community & education; Brands & organizations. These are onboarding classifications only. Existing native content categories were not changed; do not overwrite their parent hierarchy with creator names.

## Implemented review page

`/channel/start-the-peace` has a cinematic header, share action, categorized/paginated gallery, project links and About section. It appears in the frontend creator directory. It uses 34 already-published Sanity gallery photos, with document IDs preserved, plus published homepage description and the existing website logo. It does not import unreleased audio/video, invent followers or activity, provision accounts, send invitations, transfer ownership or modify either production website.

Refresh the reviewed snapshot explicitly from `frontend/`:

```sh
node --use-env-proxy scripts/sync-start-the-peace.mjs
npm test
npm run build
```

The script reads only published pages and enabled photos, validates the image origin and leaves the existing snapshot untouched on failure. It uses no token or dependency. Review the diff and deploy through a PR. This is a repeatable manual content refresh, not a live or bidirectional synchronization service. Existing Start the Peace Studio publishing remains unchanged.

## Still to connect

The Divine Media repository has no verified shared client/project registry or Sanity creator schema. Do not claim those are synchronized. Before enabling writes, identify that registry and its authoritative client/project IDs, then attach explicit references to these records. The local Drive inventory retains original names and folder IDs for reconciliation, without publishing the entire past-client list.

Start the Peace has no newly provisioned native AVideo user, playlist or creator login in this change. Set those up through the existing authenticated native management workflow after confirming the intended identity/contact and ownership. Until then, management opens the existing signed-in media tools; no channel ID is used as authorization. Inviting creators is a later, separate task.

Recommended rollout: review Start the Peace → resolve duplicate/unnamed roster candidates → stage the first 20–30 confirmed identities/projects → provision inactive native profiles and map approved sample media → test permissions → invite creators when requested. Scale to 50 confirmed creators rather than treating every folder as an account.

## Credits taxonomy

`packages/creator-credits.mjs` defines portable credit references: `creatorId`, `name`, controlled `role`, optional `roleLabel`, `verification`, `showPublicly`. Multiple roles and multiple creators are supported per project or media item. Photographer, artist, performer, composer, lyricist, producer, director, cinematographer, editor, designer, crew and organization roles remain distinct. Credits default to unverified and hidden from public presentation. They confer no ownership or permissions. This contract is prepared for registry/adapter integration, not yet persisted by the live CMS or upload form.

Retain source ID3/QuickTime tags in an intake manifest, including raw embedded artist/album/copyright/camera tags. They are provenance, not verified person IDs. Do not infer photographer/artist identity solely from folder names or automatically expose private credit notes. Confirm collaborator references before connecting accounts. The same creator reference can be reused across unrelated projects without copying that identity.

Folder search initially omitted binary-only children. Full folder listing confirmed one image in the new Start the Peace Channels folder; the source remains under Kyjuan. Use full folder listings for intake inventories rather than text/document search.

## Roster preview

Build with `VITE_CREATOR_ROSTER_PREVIEW=true npm run build` to enable `/creator-preview` and individual `/creator-preview/<slug>` draft presentations. The default production build excludes the preview route. The roster includes the 17 creator candidates (one unnamed) and 33 channel/project candidates, preserving source spellings for review. Search, type filters, pagination and individual profile stubs are provided. Known existing page links are references, not ownership assignments. Native user/client IDs remain null and credits unassigned; no accounts, invitation emails, backend records or Sanity documents are created by the preview. Drive links and folder IDs are omitted from the browser fixture. The preview URL is shareable to anyone who has it; it is not an authenticated administrative portal.

### On-site image viewing and sharing

Start the Peace gallery images open in an accessible in-page dialog, with keyboard navigation and photo-specific canonical page links (`/channel/start-the-peace#photo-<document-id>`). Shared links reopen the viewer, including photos beyond the first gallery page. Image clicks no longer navigate to raw CDN files. This changes navigation, not storage authorization: the imported gallery derivatives still come from the existing public Sanity dataset. Private image delivery and server migration are not completed by this UI change; do not treat public Sanity images as gated or promise screenshot/copy protection. Existing native AVideo media access rules remain unchanged.

The approved December 3 production release explicitly enables the public draft roster using `frontend/netlify.toml`'s production build environment. Unconfigured/local default builds still exclude it. Remove that production flag to retire the roster preview; it is not an access-control boundary.
