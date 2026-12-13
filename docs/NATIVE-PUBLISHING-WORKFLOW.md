# Native AVideo → Divine Media publishing

AVideo remains the source of truth for saved public profiles, media, native playlist membership/order and homepage flags. Frontend design changes still require a release; content changes covered below do not.

## What flows through

- Profile name, handle, biography, avatar, cover and website/support link: the native public profile projection. Native resolved image URLs are preferred; local uploaded profile images carry a file-modification version to avoid showing an overwritten image from browser cache.
- DivineCreative reads by stable native account ID 1 as well as the handle. Channel profile metadata can load even when its current media page is empty. Channel pagination is scoped to the native owner before limiting rows.
- Public creator playlists: projected from native public records. Public playlist pages live at `/playlists/<native-id>`; native membership and order are read on request. Private/unlisted lists, inactive owners and inaccessible media are excluded. Draft/unlisted member videos are excluded even when the signed-in owner could edit them.
- Murphy Lee's artist page reads public playlist **376**, including audio and video, instead of a fixed frontend ID list. Removed items stop appearing after refresh. The native private Basement item is filtered out; its visibility is unchanged.
- Homepage playlist rows use native `playlists.showOnFirstPage` for public lists. Video Spotlight/slider selection still uses native `videos.isSuggested`; channel-featured and homepage-playlist flags are separate settings.
- Studio → Homepage & Spotlight now exposes eligible public playlist homepage checkboxes alongside the existing video-feature and slider-order controls.
- Catalog artwork uses the native cover when supplied. An old frontend override no longer replaces edited native Murphy Lee audio covers on successful native catalog reads.

## Save / publish / feature

1. Save the profile change or upload and save its public image in AVideo.
2. For a media item, save its title/description/artwork and choose its intended native visibility. Uploading/encoding a draft is not publishing it.
3. Edit the native playlist and save its membership/order. Set the playlist itself to Public only when intended for public access. Its members retain their own visibility/access rules.
4. For a homepage collection, enable the public playlist's homepage setting. For a video slider entry, use the video's Featured setting and save slider order separately.
5. Open the public page or focus its existing browser tab. Creator profiles and native playlist presentations re-read when focused/visible and every 60 seconds while visible. Refresh controls are also available. Active fullscreen media is not interrupted by polling. The main catalog already refreshes every 60 seconds.
6. Verify signed out. A public playlist does not publish a private soundtrack or draft inside it. The private Studio playlist API remains separate and authenticated.

## Audit for this fix — December 13, 2026

The saved Murphy Lee playlist order differs from the former frontend list: continuous album (20), private Basement (38), Ready (87), Check (89), National 314 Day (73), Start the Peace (72), Tear the Mall Up (86), Murphy Lee (88). Only public/playable entries cross the public boundary. The playlist homepage flag was stored as 0; it was enabled for playlist 376 to implement the owner's requested homepage placement, preserving visibility, membership and every other playlist field.

The saved profile row still points to the prior Sanity cover URL. Native `User::getBackground(1)` resolves that same URL; no newer uploaded profile banner was found among the account's public profile files. This fix does not invent or replace a cover image. A newer cover must actually be saved in AVideo before it can appear on the public page. The profile refresh and image-version paths now support subsequent saves without a frontend build.

Verification includes the public playlist permission contract (private/unlisted list denial, inactive owner denial, native access denial, private/unlisted/denied member filtering), the existing profile whitelist contract, and browser checks for native cover refresh on focus, playlist order changes, public playlist routing, Murphy Lee's native membership, and homepage playlist selection. Native profile values, media statuses, original files, ownership and playlist membership were not rewritten by the read-adapter change.
